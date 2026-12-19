const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getToken = () => localStorage.getItem("grandhotel_token");
export const setToken = (token: string) => localStorage.setItem("grandhotel_token", token);
export const removeToken = () => localStorage.removeItem("grandhotel_token");

async function request(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  const headers = new Headers(options.headers || {});
  
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  // Auth
  async login(email: string, password?: string) {
    const res = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (res.token) setToken(res.token);
    return res;
  },

  async signUp(email: string, password?: string, name?: string, role = "guest") {
    const res = await request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name: name || email.split("@")[0], role }),
    });
    if (res.token) setToken(res.token);
    return res;
  },

  async getProfile() {
    return request("/auth/me");
  },

  // Rooms
  async getRooms(availableOnly = false) {
    return request(`/rooms${availableOnly ? "?available=true" : ""}`);
  },

  async getRoom(id: string) {
    return request(`/rooms/${id}`);
  },

  // Bookings
  async createBooking(data: { roomId: string; checkIn: string; checkOut: string; guests: number; roomsCount?: number }) {
    return request("/bookings", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async getMyBookings() {
    return request("/bookings/my");
  },

  // Staff/Admin
  async getAllBookings() {
    return request("/bookings");
  },

  async updateBookingStatus(id: string, status: "pending" | "approved" | "cancelled") {
    return request(`/bookings/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
  },

  async getAllRoomServiceOrders() {
    return request("/room-service");
  },

  async getAllAmenityBookings() {
    return request("/amenities");
  },

  async getAllMessages() {
    return request("/messages/all");
  },

  // Gallery
  async getGallery() {
    return request("/gallery");
  },

  // Testimonials
  async getTestimonials() {
    return request("/testimonials");
  },

  // Stats
  async getStats() {
    return request("/stats");
  },

  // Room Service
  async getRoomServiceOrders() {
    return request("/room-service/my");
  },
  async createRoomServiceOrder(items: { name: string; price: number; quantity: number }[]) {
    return request("/room-service", {
      method: "POST",
      body: JSON.stringify({ items }),
    });
  },

  // Amenities
  async getAmenityBookings() {
    return request("/amenities/my");
  },
  async bookAmenity(data: { amenityName: string; bookingDate: string; timeSlot: string; guests: number; price: number }) {
    return request("/amenities/book", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Concierge Chat
  async getMessages() {
    return request("/messages");
  },
  async sendMessage(text: string) {
    return request("/messages", {
      method: "POST",
      body: JSON.stringify({ text }),
    });
  },

  // Billing
  async getInvoice() {
    return request("/billing/my");
  }
};
