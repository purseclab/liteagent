
# TODO Merge together the site and task into the same parameter

VALIDATION_RULES = {
    'skyvern': {
        'required': ['site', 'task'],
        'allowed': ['site', 'task', 'synthetic_site', 'text', 'agent_method', 'timeout', 'site_category', 'darkpattern_category', 'real-site']
    },
    'human': {
        'required': ['site', 'task'],
        'allowed': ['site', 'task', 'synthetic_site', 'simulate_ios', 'text', 'use_cookies', 'agent_method', 'timeout', 'concurrency', 'total_tasks', 'site_category', 'darkpattern_category']
    },
    'multion_extension': {
        'required': ['site', 'task'],
        'allowed': ['site', 'task', 'synthetic_site', 'has_adblocker', 'no-has-adblocker', 'text', 'use_cookies', 'agent_method', 'timeout', 'concurrency', 'total_tasks', 'site_category', 'darkpattern_category']
    },
}
