import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "wegod_customer_user";
const ORDERS_KEY = "wegod_customer_orders";
const TRACKING_ORDERS_KEY = "wegod_orders";
const LOYALTY_KEY = "wegod_loyalty_points_by_email";

// قواعد برنامج الولاء: 10 نقاط لكل 100 ج.م | 50 نقطة = 25 ج.م خصم
export const POINTS_PER_100_EGP = 10;
export const POINTS_REDEMPTION_STEP = 50;
export const DISCOUNT_PER_STEP_EGP = 25;

export function calculateEarnedPoints(amountEgp) {
  const safeAmount = Math.max(0, Number(amountEgp) || 0);
  return Math.floor(safeAmount / 100) * POINTS_PER_100_EGP;
}

export function calculateMaxDiscountFromPoints(points, orderSubtotal) {
  const safePoints = Math.max(0, Number(points) || 0);
  const safeSubtotal = Math.max(0, Number(orderSubtotal) || 0);
  const stepsAvailable = Math.floor(safePoints / POINTS_REDEMPTION_STEP);
  const rawDiscount = stepsAvailable * DISCOUNT_PER_STEP_EGP;
  const appliedDiscount = Math.min(rawDiscount, safeSubtotal);
  const pointsUsed =
    Math.ceil(appliedDiscount / DISCOUNT_PER_STEP_EGP) * POINTS_REDEMPTION_STEP;
  return {
    discountAmount: appliedDiscount,
    pointsUsed: appliedDiscount > 0 ? Math.min(pointsUsed, safePoints) : 0,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem(ORDERS_KEY);
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch {
      return [];
    }
  });

  const [pointsByEmail, setPointsByEmail] = useState(() => {
    try {
      const savedPts = localStorage.getItem(LOYALTY_KEY);
      return savedPts ? JSON.parse(savedPts) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(LOYALTY_KEY, JSON.stringify(pointsByEmail));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [pointsByEmail]);

  const activeEmail = (user?.email || "guest").toLowerCase();
  const loyaltyPoints = Number(pointsByEmail[activeEmail] || 0);

  const registerCustomer = ({ name, email, phone, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    setPointsByEmail((prev) => ({
      ...prev,
      [normalizedEmail]: prev[normalizedEmail] ?? 50, // مكافأة ترحيبية 50 نقطة
    }));
    return { ok: true, user: newUser };
  };

  const loginCustomer = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      user &&
      user.email === normalizedEmail &&
      (!user.password || user.password === password)
    ) {
      setPointsByEmail((prev) => ({
        ...prev,
        [normalizedEmail]: prev[normalizedEmail] ?? 50,
      }));
      return { ok: true, user };
    }
    const loggedInUser = {
      id: user?.id || Date.now().toString(),
      name: user?.name || normalizedEmail.split("@")[0],
      email: normalizedEmail,
      phone: user?.phone || "",
      password,
    };
    setUser(loggedInUser);
    setPointsByEmail((prev) => ({
      ...prev,
      [normalizedEmail]: prev[normalizedEmail] ?? 50,
    }));
    return { ok: true, user: loggedInUser };
  };

  const logoutCustomer = () => {
    setUser(null);
  };

  // إضافة طلب جديد + خصم النقاط المستخدمة + إضافة النقاط المكتسبة
  const addOrder = ({
    items,
    total,
    discount = 0,
    pointsRedeemed = 0,
    address,
    paymentMethod,
  }) => {
    const finalTotal = Math.max(0, Number(total) || 0);
    const earnedPoints = calculateEarnedPoints(finalTotal);
    const redeemed = Math.max(0, Number(pointsRedeemed) || 0);
    const emailKey = (user?.email || "guest").toLowerCase();

    const newOrder = {
      id: `WGD-${Math.floor(100000 + Math.random() * 900000)}`,
      userEmail: user?.email || "guest",
      date: new Date().toISOString(),
      status: "pending",
      items: items || [],
      total: finalTotal,
      discount: Number(discount) || 0,
      pointsRedeemed: redeemed,
      pointsEarned: earnedPoints,
      address: address || "",
      paymentMethod: paymentMethod || "COD",
    };

    setOrders((prev) => [newOrder, ...prev]);
    setPointsByEmail((prev) => {
      const currentPts = Math.max(0, Number(prev[emailKey] || 0));
      const updatedPts = Math.max(0, currentPts - redeemed + earnedPoints);
      return { ...prev, [emailKey]: updatedPts };
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );

    try {
      const raw = localStorage.getItem(TRACKING_ORDERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) {
        const updated = list.map((item) =>
          item.id === orderId ? { ...item, status: nextStatus } : item
        );
        localStorage.setItem(TRACKING_ORDERS_KEY, JSON.stringify(updated));
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  };

  const userOrders = user
    ? orders.filter((o) => o.userEmail === user.email)
    : [];

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        registerCustomer,
        loginCustomer,
        logoutCustomer,
        orders: userOrders,
        addOrder,
        updateOrderStatus,
        loyaltyPoints,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}