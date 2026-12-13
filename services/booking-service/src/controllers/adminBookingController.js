const pool = require('../config/db');
const bookingQuery = `SELECT b.id, b.booking_code AS bookingCode, b.customer_name AS customerName,
 b.customer_phone AS customerPhone, b.customer_email AS customerEmail, b.total_seats AS totalSeats,
 b.total_amount AS totalAmount, b.status, b.created_at AS createdAt, t.departure_time AS departureTime,
 b.user_id AS userId, b.trip_id AS tripId, t.status AS tripStatus,
 s1.name AS origin, s2.name AS destination, CONCAT_WS(' → ',s1.name,s2.name) AS trip,
 (SELECT GROUP_CONCAT(tk.seat_code ORDER BY tk.seat_code SEPARATOR ', ') FROM tickets tk WHERE tk.booking_id=b.id) AS seats
 FROM bookings b LEFT JOIN trip_db.trips t ON b.trip_id=t.id
 LEFT JOIN trip_db.routes r ON t.route_id=r.id LEFT JOIN trip_db.stations s1 ON r.origin_station_id=s1.id
 LEFT JOIN trip_db.stations s2 ON r.destination_station_id=s2.id`;
async function getAdminBookings(req,res){try{const [bookings]=await pool.query(`${bookingQuery} ORDER BY b.created_at DESC`);return res.json({status:'success',success:true,total:bookings.length,bookings});}catch(e){console.error('getAdminBookings:',e);return res.status(500).json({status:'error',success:false,message:'Không thể tải danh sách đặt vé: '+e.message});}}
async function getRecentAdminBookings(req,res){try{const [bookings]=await pool.query(`${bookingQuery} ORDER BY b.created_at DESC LIMIT 5`);return res.json({status:'success',success:true,bookings});}catch(e){console.error('getRecentAdminBookings:',e);return res.status(500).json({status:'error',success:false,message:'Không thể tải đặt vé gần đây: '+e.message});}}
module.exports={getAdminBookings,getRecentAdminBookings};
