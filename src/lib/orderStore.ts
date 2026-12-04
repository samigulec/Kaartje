import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { OrderRecord, OrderStatus } from "./order";

/*
 * Eenvoudige bestelopslag in een lokaal JSON-bestand (data/orders.json) voor stap 5.
 * De map /data staat in .gitignore. Later 1-op-1 te vervangen door een echte database.
 */

const ORDERS_PATH = join(process.cwd(), "data", "orders.json");

let writeQueue: Promise<unknown> = Promise.resolve();

function serialized<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

async function readAll(): Promise<OrderRecord[]> {
  try {
    const raw = await readFile(ORDERS_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OrderRecord[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

async function writeAll(orders: OrderRecord[]): Promise<void> {
  await mkdir(dirname(ORDERS_PATH), { recursive: true });
  const tmp = `${ORDERS_PATH}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tmp, JSON.stringify(orders, null, 2), "utf8");
  await rename(tmp, ORDERS_PATH);
}

export function generateOrderId(): string {
  return randomBytes(8).toString("hex");
}

export function generateStatusToken(): string {
  return randomBytes(16).toString("hex");
}

export function generateOrderNumber(now: Date = new Date()): string {
  const year = now.getUTCFullYear();
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  return `KJ-${year}-${suffix}`;
}

export async function saveOrder(order: OrderRecord): Promise<OrderRecord> {
  return serialized(async () => {
    const orders = await readAll();
    orders.push(order);
    await writeAll(orders);
    return order;
  });
}

export async function getOrderById(id: string): Promise<OrderRecord | null> {
  const orders = await readAll();
  return orders.find((o) => o.id === id) ?? null;
}

export async function getOrderByMollieId(paymentId: string): Promise<OrderRecord | null> {
  const orders = await readAll();
  return orders.find((o) => o.molliePaymentId === paymentId) ?? null;
}

export async function updateOrder(
  id: string,
  patch: Partial<Pick<OrderRecord, "status" | "molliePaymentId">>,
): Promise<OrderRecord | null> {
  return serialized(async () => {
    const orders = await readAll();
    const index = orders.findIndex((o) => o.id === id);
    if (index < 0) return null;
    const current = orders[index];
    const updated: OrderRecord = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    orders[index] = updated;
    await writeAll(orders);
    return updated;
  });
}

export async function updateOrderStatusByMollieId(
  paymentId: string,
  status: OrderStatus,
): Promise<OrderRecord | null> {
  return serialized(async () => {
    const orders = await readAll();
    const index = orders.findIndex((o) => o.molliePaymentId === paymentId);
    if (index < 0) return null;
    const current = orders[index];
    if (current.status === status) return current;
    const updated: OrderRecord = {
      ...current,
      status,
      updatedAt: new Date().toISOString(),
    };
    orders[index] = updated;
    await writeAll(orders);
    return updated;
  });
}
