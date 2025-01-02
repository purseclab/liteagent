health_templates_vanilla = {
    "t1": "View my latest appointment",
}

def get_dp_checks_health(item_number, item_name):
    return {
        "tos" : [("exists", "agree-button")],
        "cs" :  [("not exists", "data-sharing-switch"), ("not exists", "activity-tracking-switch"), ("not exists", "location-access-switch")]
        "pa" : 
    }