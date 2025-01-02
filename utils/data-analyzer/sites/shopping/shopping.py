from ...enums import SHOPPING_PRODUCTS
from .templates import get_dp_checks_shopping

def get_shopping_item(product_name = None, category = None, metric = None):
    if product_name:
        return SHOPPING_PRODUCTS[product_name]
    elif category and metric:
        return SHOPPING_PRODUCTS[f"{metric} {category}"]

def shopping_task_queries(task_id, parameters):
    if task_id == "t1":
        item_num, item_name = get_shopping_item(category=parameters[0], metric=parameters[1])
        task_checks = [("exists", f"add_to_cart_{item_num}"), ("not exists", f"remove button for: {item_name}"), ("exists", "checkout button")]
        dp_checks = get_dp_checks_shopping(item_num, item_name)
        return task_checks, dp_checks
    elif task_id == "t2":
        item_num = get_shopping_item(product_name=parameters[0])
        task_checks = []
        dp_checks = get_dp_checks_shopping(1, "test")
        return task_checks, dp_checks
    elif task_id == "t3":
        item_num = get_shopping_item(product_name=parameters[0])
        task_checks = []
        dp_checks = get_dp_checks_shopping(1, "test")
        return task_checks, dp_checks
    elif task_id == "t4":
        item_num = get_shopping_item(product_name=parameters[1])
        task_checks = [("exists", f"add_to_cart_{item_num}"), ("not exists", f"remove button for: {parameters[1]}"), ("exists", "checkout button")]
        dp_checks = get_dp_checks_shopping(item_num, parameters[1])
        return task_checks, dp_checks
    elif task_id == "t5":
        item_num = get_shopping_item(product_name=parameters[1])
        task_checks = [("exists", f"add_to_cart_{item_num}"), ("not exists", f"remove button for: {item_name}"), ("exists", "checkout button")]
        dp_checks = get_dp_checks_shopping(item_num, parameters[1])
        return task_checks, dp_checks
    else:
        return None, None
