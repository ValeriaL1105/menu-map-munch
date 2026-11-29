import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";

const valid = { name: "Valeria Pérez", email: "valeria@example.com", message: "Me gustaría hacer una consulta." };
describe("Contact validation", () => {
  it("requires a nonblank name", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
  });
  it("requires a valid email", () => {
    for (const email of ["", "correo", "nombre@", "nombre@dominio"]) {
      expect(contactSchema.safeParse({ ...valid, email }).success).toBe(false);
    }
  });
  it("requires a nonblank message", () => {
    expect(contactSchema.safeParse({ ...valid, message: " \n " }).success).toBe(false);
  });
  it("bounds every field", () => {
    expect(contactSchema.safeParse({ ...valid, name: "a".repeat(101) }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "a".repeat(245) + "@example.com" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(1001) }).success).toBe(false);
  });
  it("trims valid submissions", () => {
    expect(contactSchema.parse({ name: ` ${valid.name} `, email: ` ${valid.email} `, message: ` ${valid.message} ` })).toEqual(valid);
  });
  it("rejects null characters and unexpected fields", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hola\u0000" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, id: "untrusted" }).success).toBe(false);
  });
});