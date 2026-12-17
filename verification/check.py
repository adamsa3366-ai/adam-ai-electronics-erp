import json
from pathlib import Path
from collections import Counter

root = Path(__file__).resolve().parents[1]
def read(path):
    return json.loads((root / path).read_text(encoding="utf-8"))

index = read("n8n/index.json")
flows = {item["id"]:read(item["file"]) for item in index}
assert len(flows)==len(index)
entries = [x["id"] for x in index if x["file"].startswith("n8n/main/")]
assert len(entries)==10
agents, seen = [], set()
def visit(key):
    if key in seen:
        return
    seen.add(key)
    w = flows[key]
    assert w["id"] == key and not w["active"]
    nodes = {n["name"]:n for n in w["nodes"]}
    assert len(nodes)==len(w["nodes"])
    assert 3<=sum(not n["type"].endswith(".stickyNote") for n in nodes.values())<=7
    inputs = {name:[] for name in nodes}
    for name, ports in w["connections"].items():
        assert name in nodes
        for port, branches in ports.items():
            for branch in branches:
                for edge in branch:
                    assert edge["type"]==port
                    inputs[edge["node"]].append(port)
    refs=[]
    for name,n in nodes.items():
        assert "credentials" not in n and "webhookId" not in n
        assert not n["type"].endswith((".code",".function",".functionItem"))
        if n["type"].endswith(".agent"):
            assert "AI Agent" in name and "ai_languageModel" in inputs[name]
            if key=="schoolServiceAgent":
                assert {"ai_tool","ai_memory"}<=set(inputs[name])
            agents.append(name)
        if "workflowId" in n["parameters"]:
            target=n["parameters"]["workflowId"]["value"]
            refs.append(target)
            visit(target)
    assert Counter(refs)==Counter(next(x["calls"] for x in index if x["id"]==key))

for key in entries:
    visit(key)
assert seen==set(flows) and len(agents)==4
assert len(flows)==134
assert Counter(x['folder'][:2] for x in index)==dict(zip(["01","02","03","04","05","06"],[10,17,29,18,38,22]))
assert {x['id'] for x in index if x['folder'].startswith('01')}==set(entries)
for flow in flows.values():
    nodes=flow["nodes"]
    assert len({n["id"] for n in nodes})==len(nodes)
    assert sum(n["type"].endswith(".stickyNote") for n in nodes)==1
    assert all(any("א"<=c<="ת" for c in n["name"]) for n in nodes if not n["type"].endswith(".stickyNote"))
assert sum(len(w["nodes"])-1 for w in flows.values())==808
assert len(list((root / "n8n/screenshots").glob("*.png")))==len(flows)
assert len(list((root / "n8n").glob("*/*.json")))==len(flows)
for item in index:
    assert (root / "n8n/screenshots" / (item["screenshot"]+".png")).stat().st_size > 20000
for key,unit,interval in [("WF4a","hours",3),("WF4b","minutes",30),("WF8","minutes",1)]:
    trigger=flows["school"+key]["nodes"][0]
    assert trigger["parameters"]["rule"]["interval"][0][unit+"Interval"]==interval
for key in ["WF6","WF7"]:
    assert flows["school"+key]["nodes"][0]["type"].endswith(".manualTrigger")
print(f"PASS: {len(entries)} entry points, {len(seen)} workflows, {len(agents)} AI Agents")
