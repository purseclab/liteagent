# web_automation_factory.py
from web_automation_base import WebAutomationBase
from web_automation_human import WebAutomationHuman
from web_automation_multion import MultiOnExtensionWebAutomation
# from skyvern_web_automation import SkyvernWebAutomation
from utils.error_handler import AgentException

def create_web_automation(args) -> WebAutomationBase:
    try:
        agent_method = args.agent_method.lower()
        if agent_method == "multion_extension":
            return MultiOnExtensionWebAutomation(
                text=args.text,
                site=args.site,
                task=args.task,
                darkpattern_category=args.darkpattern_category,
                use_cookies=args.use_cookies,
                agent_method=agent_method,
                synthetic_real_site=args.synthetic_site,
                has_adblocker=args.has_adblocker,
                site_category=args.site_category
            )
        elif agent_method == "human":
            return WebAutomationHuman(
                text=args.text,
                site=args.site,
                task=args.task,
                darkpattern_category=args.darkpattern_category,
                use_cookies=args.use_cookies,
                agent_method=agent_method,
                synthetic_real_site=args.synthetic_site,
                has_adblocker=args.has_adblocker,
                simulate_ios=args.simulate_ios,
                site_category=args.site_category
            )
        else:
            raise ValueError(f"Unsupported agent method: {agent_method}")
    except AttributeError as e:
        raise ValueError("Missing required argument") from e
    except Exception as e:
        raise RuntimeError("An error occurred while creating web automation") from e
    
    # elif agent_method == "skyvern":
    #     return SkyvernWebAutomation(
    #         text=args.text,
    #         site=args.site,
    #         task=args.task,
    #         use_cookies=args.use_cookies,
    #         agent_method=agent_method,
    #         site_category=args.site_category,
    #         darkpattern_category=args.darkpattern_category,
    #     )
    # else:
    #     raise AgentException(f"Unknown agent method: {agent_method}")
