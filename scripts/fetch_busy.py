#!/usr/bin/env python3
"""Fetch the public free/busy iCal feed of the "Gespenster Bar" Google Calendar
and write the booked date ranges to lindau/busy.json.

Stdlib only (runs in a plain GitHub Action, no pip install).
Output format:
  {"updated": "2026-11-29T16:30:00Z",
   "busy": [{"start": "2026-12-11", "end": "2026-12-13"}]}
"end" is exclusive = departure day (that night is free again).

Usage: python3 fetch_busy.py [output_path] [--ics local_file.ics]
"""
import datetime as dt
import json
import re
import sys
import urllib.request

CALENDAR_ID = "c_6f5bec9b2d323edad55f1529567267ecceb2f6b4838ca12babaaeb33686a4a03@group.calendar.google.com"
ICS_URL = ("https://calendar.google.com/calendar/ical/"
           + CALENDAR_ID.replace("@", "%40") + "/public/basic.ics")
KEEP_PAST_DAYS = 31  # drop stays that ended more than a month ago


def unfold(text):
    # RFC 5545: lines starting with space/tab continue the previous line
    return re.sub(r"\r?\n[ \t]", "", text).splitlines()


def parse_date(prop_line):
    """'DTSTART;VALUE=DATE:20261211' or 'DTSTART:20261211T140000Z' -> date"""
    value = prop_line.split(":", 1)[1].strip()
    return dt.date(int(value[0:4]), int(value[4:6]), int(value[6:8]))


def busy_ranges(ics_text, today):
    ranges, ev = [], None
    for line in unfold(ics_text):
        if line == "BEGIN:VEVENT":
            ev = {}
        elif line == "END:VEVENT" and ev is not None:
            if ev.get("status") != "CANCELLED" and "start" in ev:
                start = ev["start"]
                end = ev.get("end") or start + dt.timedelta(days=1)
                if end <= start:  # timed event within one day -> block that night
                    end = start + dt.timedelta(days=1)
                if end >= today - dt.timedelta(days=KEEP_PAST_DAYS):
                    ranges.append((start, end))
            ev = None
        elif ev is not None:
            if line.startswith("DTSTART"):
                ev["start"] = parse_date(line)
            elif line.startswith("DTEND"):
                ev["end"] = parse_date(line)
            elif line.startswith("STATUS:"):
                ev["status"] = line.split(":", 1)[1].strip()
    # merge overlapping / touching ranges
    ranges.sort()
    merged = []
    for s, e in ranges:
        if merged and s <= merged[-1][1]:
            merged[-1] = (merged[-1][0], max(merged[-1][1], e))
        else:
            merged.append((s, e))
    return [{"start": s.isoformat(), "end": e.isoformat()} for s, e in merged]


def main():
    args = sys.argv[1:]
    out = "lindau/busy.json"
    ics_file = None
    if "--ics" in args:
        i = args.index("--ics")
        ics_file = args[i + 1]
        del args[i:i + 2]
    if args:
        out = args[0]

    if ics_file:
        with open(ics_file, encoding="utf-8") as f:
            text = f.read()
    else:
        with urllib.request.urlopen(ICS_URL, timeout=30) as r:
            text = r.read().decode("utf-8")
    if "BEGIN:VCALENDAR" not in text:
        sys.exit("Feed did not return a calendar – is the calendar still public?")

    busy = busy_ranges(text, dt.date.today())
    data = {"updated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "busy": busy}

    # only rewrite when the ranges changed (avoids a commit every hour)
    try:
        with open(out, encoding="utf-8") as f:
            if json.load(f).get("busy") == busy:
                print(f"No change ({len(busy)} stays).")
                return
    except (OSError, ValueError):
        pass
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
        f.write("\n")
    print(f"Wrote {out} with {len(busy)} stays.")


if __name__ == "__main__":
    main()
