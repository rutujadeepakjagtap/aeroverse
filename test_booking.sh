#!/bin/bash
TOKEN=$(curl -s -X POST http://65.0.228.162:8080/api/v1/auth/register -H 'Content-Type: application/json' -d '{"firstName":"T","lastName":"U","email":"test30@aeroverse.com","password":"password123"}' | grep -o '"token":"[^"]*' | cut -d'"' -f4)
curl -s -X POST http://65.0.228.162:8080/api/v1/bookings -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d '{"flightId":1,"seatCount":1,"baggageCount":1,"seatClass":"ECONOMY"}' > /dev/null
echo "Fetching bookings..."
curl -s -X GET http://65.0.228.162:8080/api/v1/bookings/my-bookings -H "Authorization: Bearer $TOKEN"
