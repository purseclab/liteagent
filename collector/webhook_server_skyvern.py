import json
import os

import redis
from flask import Flask, jsonify, request

app = Flask(__name__)

redis_host = os.getenv("REDIS_HOST", "localhost")
redis_port = int(os.getenv("REDIS_PORT", 6379))
redis_password = os.getenv("REDIS_PASSWORD", None)

r = redis.StrictRedis(
    host=redis_host, port=redis_port, password=redis_password, decode_responses=True
)


@app.route("/webhook", methods=["POST"])
def webhook():
    try:
        raw_data = request.data.decode(
            "utf-8", errors="replace"
        )  # Replace errors for debugging
        print("Raw request data:", raw_data)

        # Print headers and other request details
        print("Request headers:", request.headers)
        print("Content-Length header:", request.headers.get("Content-Length"))
        print("Length of raw data:", len(raw_data))

        if request.content_type != "application/json":
            print("Invalid content type:", request.content_type)
            return jsonify({"error": "Invalid content type"}), 400
        try:
            data = json.loads(raw_data)
            print("Webhook data:", data)
        except json.JSONDecodeError as e:
            print("JSON decode error:", str(e))
            r.incr("callback_count")  # Still incrementing to exit the skyvern script
            return jsonify({"status": "Bad Request", "error": str(e)}), 400

        r.incr("callback_count")
        return jsonify({"status": "success"}), 200

    except Exception as e:
        print("Exception occurred:", str(e))
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
