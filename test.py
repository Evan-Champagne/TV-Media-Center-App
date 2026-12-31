import json, os
d = json.load(open("launcher/apps.json"))
ids, bad = set(), []
for r in d["rows"]:
    for a in r["apps"]:
        if a["id"] in ids: bad.append(f"duplicate id: {a['id']}")
        ids.add(a["id"])
        for k in ("icon", "background"):
            if k in a and not os.path.exists("launcher/" + a[k]):
                bad.append(f"missing file: {a[k]}")
print(bad or f"all good ({len(ids)} apps)")