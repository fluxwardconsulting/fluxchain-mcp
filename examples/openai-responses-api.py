"""Print a request body only. No SDK call or network connection."""
import argparse
import json


def make_request(model):
    if not isinstance(model, str) or not model.strip():
        raise ValueError("Provide a model ID")
    return {
        "model": model.strip(),
        "tools": [{
            "type": "mcp",
            "server_label": "fluxchain",
            "server_url": "https://fluxchain.fluxward.com/mcp",
            "allowed_tools": ["suche", "hilfe"],
            "require_approval": "always",
        }],
        "input": "Use suche to find the schema for sea freight routing. Review global_freight_routing with hilfe. Do not calculate a shipment.",
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", metavar="MODEL_ID")
    args = parser.parse_args()
    if not args.model.strip():
        parser.error("Provide a model ID")
    print(json.dumps(make_request(args.model), indent=2))
