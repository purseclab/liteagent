# web_automation_factory.py
from web_automation_base import WebAutomationBase
from web_automation_human import WebAutomationHuman
from web_automation_multion import MultiOnExtensionWebAutomation
from web_automation_skyvern import SkyvernWebAutomation
from utils.error_handler import AgentException

def create_web_automation(args) -> WebAutomationBase:
    try:
        agent_method = args.agent_method.lower()
        if agent_method == "multion_extension":
            return MultiOnExtensionWebAutomation(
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
        elif agent_method == "skyvern":
                return SkyvernWebAutomation(
                    site=args.site,
                    task=args.task,
                    darkpattern_category=args.darkpattern_category,
                    agent_method=agent_method,
                    synthetic_real_site=args.synthetic_site,
                    site_category=args.site_category,
                    real_site=args.real_site
                )
        else:
            raise ValueError(f"Unsupported agent method: {agent_method}")
    except AttributeError as e:
        raise ValueError("Missing required argument") from e
    except Exception as e:
        raise RuntimeError("An error occurred while creating web automation") from e
    