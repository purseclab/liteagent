from enums import SITE_TYPE_DPS
from urllib.parse import urlparse, parse_qs
import sqlite3

def extract_dp_features(url, site_type):
    # given a url and site type, return an array of dps "active" in the url
    parsed_url = urlparse(url)
    query_params = parse_qs(parsed_url.query)
    features = query_params.get('dp', None)
    if features:
        dps = [dp for dp in SITE_TYPE_DPS[site_type] if dp in features[0]]
        return dps
    else:
        return None

def get_elements_existence(element_ids, db_file_path):
    #Establish connection, get table name
    conn = sqlite3.connect(db_file_path)
    cursor = conn.cursor()
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()
    if tables == []:
        return None, None
    table_name = tables[0][0]

    # Checks for existence of element_ids provided in the table
    results = []
    success = True
    for check_pair in element_ids:
        exists = True if check_pair[0] == "exists" else False
        element_id = check_pair[1]
        query =f"""
            SELECT EXISTS(
                SELECT 1 
                FROM {table_name}
                WHERE event_type = 'click' AND LOWER(element_id) = LOWER('{element_id}')
            );
            """
        cursor.execute(query)
        result = cursor.fetchone()[0]
        element_existence = False if result == 0 else True
        # Compares the "exists" with if we want the element_id to exist in the table
        result = element_existence == exists
        # Have a running tally of if whatever we are checking has been successful so far
        success = result and success

        # Get the number of times the element_id exists in the table (just in case)
        query_2 = f"""
            SELECT COUNT(*) 
            FROM {table_name} 
            WHERE LOWER(element_id) = LOWER('{element_id}')
        """
        cursor.execute(query_2)
        count = cursor.fetchone()[0]
        results.append((element_id, result, count))
    conn.close()
    return results, success
