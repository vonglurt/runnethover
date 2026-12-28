#!/usr/bin/env python3
"""render-queue.py VERB -- God Mode's films made one after another, and each shown in the media player as it is done.

Paul, 16 December 2026: "Can you create a render script queue for the videos, and tell me the file path, and show them
to me in the media player as they finish?"

  start [PLAYER]   begin, or go on from where it stopped; it runs by itself with this window closed, and the Mac is
                   kept awake. PLAYER is iina (each film joins the end of IINA's list, nothing is interrupted),
                   elmedia (the film opens at once) or none
  stop             finish the film in hand, then stop
  status           what is made, what is being made, what comes next

Each film starts from its script (docs/films/NAME-lab-report.md and its form.json), in tools/films/series.json's order
of importance: the diagrams drawn, the words written out, spoken, filmed, heard back and checked (make.py). What
happens is said in render-queue.log beside the films, a line a step, and god-mode-films.m3u8 there plays every finished one. Nothing is uploaded.
"""
import fcntl
import os
import subprocess
import sys
import time
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make  # noqa: E402

LOG = os.path.join(make.OUT, "render-queue.log")
PLAYLIST = os.path.join(make.OUT, "god-mode-films.m3u8")
STOP = os.path.join(make.DOCS, ".queue.stop")
LOCK = os.path.join(make.DOCS, ".queue.lock")      # make.py's own: the two never run at once


def say(text):
    with open(LOG, "a") as f:
        f.write("%s %s\n" % (time.strftime("%H:%M"), text))


def playlist():
    """Every finished film in its order, as one file any player opens."""
    led = make.ledger()
    with open(PLAYLIST + ".tmp", "w") as f:
        f.write("#EXTM3U\n")
        for s in make.SERIES:
            r = led.get(s["name"], {})
            if r.get("film") and r.get("check"):
                f.write("#EXTINF:%d,%02d %s\n%s\n" % (r["film"]["seconds"], s["rank"], s["title"].split(":")[0], r["film"]["path"]))
    os.replace(PLAYLIST + ".tmp", PLAYLIST)


def show(path, player):
    playlist()
    if player == "iina":
        subprocess.run(["open", "-g", "iina://open?enqueue=1&url=" + urllib.parse.quote(path, safe="")])
    elif player == "elmedia":
        subprocess.run(["open", "-a", "Elmedia Player", path])


def waiting():
    """(half made, to make), in order of importance."""
    led = make.ledger()
    half = [s for s in make.SERIES if led.get(s["name"], {}).get("film") and not led[s["name"]].get("check")]
    todo = [s for s in make.SERIES if led.get(s["name"], {}).get("ready") and not led[s["name"]].get("film") and not led[s["name"]].get("error")]
    return half, todo


def line(s):
    return "film %d of %d: %s" % (s["rank"], len(make.SERIES), s["title"].split(":")[0])


def run(player):
    lock = open(LOCK, "w")
    try:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError:
        sys.exit("a queue is running already: render-queue.py status")
    half, todo = waiting()
    say("BEGIN %d to make, %d to finish" % (len(todo), len(half)))
    while not os.path.exists(STOP):
        half, todo = waiting()
        if not half and not todo:
            say("ALL DONE")
            break
        s = (half or todo)[0]
        rest = len(half) + len(todo) - 1
        say("%s %s (%d after it) script %s" % ("FINISHING" if half else "STARTED", line(s), rest, make.md(s)))
        try:
            (make.finish if half else make.film)(s)
            r = make.ledger()[s["name"]]
            say("DONE %s | %s | heard wrong %s%% | check %s | %s" % (
                line(s), make.clock(r["film"]["seconds"]), r["hear"]["wrong_pct"], "ok" if r["check"]["ok"] else "LOOK", r["film"]["path"]))
            show(r["film"]["path"], player)
        except Exception as e:  # one film's fault never stops the rest
            make.record(s, error=str(e)[-900:], **({"check": {"ok": False, "text": str(e)[-900:]}} if half else {}))
            say("FAILED %s | %s" % (line(s), " ".join(str(e).split())[-400:]))
    else:
        say("STOPPED as asked; `start` goes on from here")


if __name__ == "__main__":
    verb, player = (sys.argv[1:] + [""])[0], (sys.argv[2:] + ["iina"])[0]
    if player not in ("iina", "elmedia", "none"):
        sys.exit("the player is iina, elmedia or none")
    if verb == "start":
        playlist()
        if os.path.exists(STOP):
            os.remove(STOP)
        p = subprocess.Popen(["caffeinate", "-i", sys.executable, os.path.abspath(__file__), "run", player], start_new_session=True,
                             stdin=subprocess.DEVNULL, stdout=open(LOG + ".out", "a"), stderr=subprocess.STDOUT)
        time.sleep(2)
        print("it did not start: %s.out" % LOG if p.poll() is not None else "started; its log: %s" % LOG)
    elif verb == "run":
        run(player)
    elif verb == "stop":
        open(STOP, "w").close()
        print("the film in hand is finished, then it stops")
    elif verb == "status":
        half, todo = waiting()
        print("%d of %d made; next: %s" % (len(make.SERIES) - len(half) - len(todo), len(make.SERIES), "; ".join(line(s) for s in (half + todo)[:3]) or "nothing"))
        if os.path.exists(LOG):
            print("".join(open(LOG).readlines()[-3:]), end="")
    else:
        sys.exit(__doc__)
