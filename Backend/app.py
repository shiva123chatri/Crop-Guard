from flask import Flask, request, jsonify
import requests

app = Flask(__name__)


@app.route('/nearby-pharmacies', methods=['POST'])
def get_nearby_pharmacies():

    location = request.json

    lat = location.get('lat')
    lng = location.get('lng')

    if lat is None or lng is None:
        return jsonify({
            "error": "Latitude and longitude are required"
        }), 400

    query = f"""
    [out:json];
    (
        node["amenity"="pharmacy"](around:5000,{lat},{lng});
        way["amenity"="pharmacy"](around:5000,{lat},{lng});
        relation["amenity"="pharmacy"](around:5000,{lat},{lng});
    );
    out center;
    """

    try:
        response = requests.post(
            "https://overpass-api.de/api/interpreter",
            data={"data": query},
            headers={
                "User-Agent": "SIH2024-Pharmacy-App/1.0"
            },
            timeout=30
        )

        response.raise_for_status()

        data = response.json()

        pharmacies = []

        for place in data.get("elements", []):

            tags = place.get("tags", {})

            if "lat" in place:
                latitude = place["lat"]
                longitude = place["lon"]

            elif "center" in place:
                latitude = place["center"]["lat"]
                longitude = place["center"]["lon"]

            else:
                continue

            pharmacies.append({
                "name": tags.get("name", "Unnamed Pharmacy"),
                "latitude": latitude,
                "longitude": longitude,
                "address": tags.get(
                    "addr:street",
                    "Address not available"
                ),
                "phone": tags.get(
                    "phone",
                    "Not available"
                )
            })

        return jsonify(pharmacies)

    except requests.RequestException as e:

        return jsonify({
            "error": "Unable to fetch pharmacy data",
            "details": str(e)
        }), 500


@app.route('/top-pharmacists', methods=['GET'])
def get_top_pharmacists():

    pharmacists = [
        {
            "name": "Pharmacist A",
            "location": "Mumbai",
            "contact": "1234567890"
        },
        {
            "name": "Pharmacist B",
            "location": "Delhi",
            "contact": "9876543210"
        },
        {
            "name": "Pharmacist C",
            "location": "Chennai",
            "contact": "4567890123"
        },
        {
            "name": "Pharmacist D",
            "location": "Bangalore",
            "contact": "3216549870"
        },
        {
            "name": "Pharmacist E",
            "location": "Hyderabad",
            "contact": "6541239870"
        }
    ]

    return jsonify(pharmacists)


if __name__ == '__main__':
    app.run(debug=True)