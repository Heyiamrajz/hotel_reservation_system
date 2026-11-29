from datetime import date

import file_operations


def add_booking(bookings):
    name = input("Enter guest name: ").strip()
    room_type = input("Enter room type: ").strip()
    check_in_date = input("Enter check-in date (YYYY-MM-DD): ").strip()
    check_out_date = input("Enter check-out date (YYYY-MM-DD): ").strip()
    if not name or not room_type:
        print("Enter a guest name and room type.")
        return
    try:
        arrival = date.fromisoformat(check_in_date)
        departure = date.fromisoformat(check_out_date)
        if arrival.isoformat() != check_in_date or departure.isoformat() != check_out_date:
            raise ValueError
    except ValueError:
        print("Enter valid dates in YYYY-MM-DD format.")
        return
    if departure <= arrival:
        print("Check-out must be after check-in.")
        return

    booking_id = max((booking["id"] for booking in bookings), default=0) + 1
    booking = {
        "id": booking_id,
        "name": name,
        "room_type": room_type,
        "check_in_date": check_in_date,
        "check_out_date": check_out_date,
        "status": "booked",
    }
    file_operations.save_to_file([*bookings, booking])
    bookings.append(booking)
    print(f"Booking added with ID: {booking_id}")
