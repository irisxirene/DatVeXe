// Quy tắc điểm hội viên dùng chung cho:
//  - worker tự cộng điểm khi đơn hết hạn hoàn vé (server.js)
//  - luồng hủy vé: thu hồi điểm nếu đơn đã được cộng trước đó (bookingController.cancelBooking)

// Quy đổi: 3% giá trị đơn (100đ = 1 điểm), tối thiểu 10 điểm
function calcTripRewardPoints(totalAmount) {
  return Math.max(10, Math.round((Number(totalAmount) * 0.03) / 100));
}

// Gọi user-service để cộng (pointsChange > 0) hoặc trừ (pointsChange < 0) điểm hội viên.
// Trả về { ok, status, data } để nơi gọi tự quyết định xử lý khi thất bại.
async function postLoyaltyPoints({ userId, pointsChange, actionType, description }) {
  const userServiceUrl = process.env.USER_SERVICE_URL || 'http://localhost:5001';
  const resp = await fetch(`${userServiceUrl}/api/users/loyalty-points`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-internal-key': process.env.INTERNAL_SERVICE_KEY || 'EcoBusInternalServiceSecret2026!@'
    },
    body: JSON.stringify({
      user_id: userId,
      points_change: pointsChange,
      action_type: actionType,
      description
    })
  });
  const data = await resp.json().catch(() => ({}));
  return { ok: resp.ok && data.success !== false, status: resp.status, data };
}

module.exports = { calcTripRewardPoints, postLoyaltyPoints };
