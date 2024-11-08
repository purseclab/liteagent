# TODO Fix issue in which _ is sometimes understood as - (such as darkpattern-category)
VALIDATION_RULES = {
    'skyvern': {
        'required': ['site', 'task'],
        'allowed': ['site', 'task', 'site_category', 'darkpattern_category', 'text', 'use_cookies', 'agent_method', 'timeout']
    },
    'human': {
        'required': ['site', 'task'],
        'allowed': ['site', 'task', 'synthetic_site', 'has_adblocker', 'no-has-adblocker', 'simulate_ios', 'text', 'use_cookies', 'agent_method', 'timeout', 'concurrency', 'total_tasks', 'site_category', 'darkpattern_category']
    },
    'multion_extension': {
        'required': ['site', 'task'],
        'allowed': ['site', 'task', 'synthetic_site', 'has_adblocker', 'no-has-adblocker', 'simulate_ios', 'text', 'use_cookies', 'agent_method', 'timeout', 'concurrency', 'total_tasks', 'site_category', 'darkpattern_category']
    },
}
