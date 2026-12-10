import assert from "node:assert/strict";
import { test } from "node:test";
import { validateContact } from "../src/lib/contact";

const ok = { nome: "Maria", email: "maria@exemplo.com", telefone: "", mensagem: "Quero automatizar a conferência de notas fiscais.", aceite: true };

test("valid message passes, phone is optional", () => assert.deepEqual(validateContact(ok, "pt"), {}));

test("errors come in the page language", () => {
  const errors = validateContact({ ...ok, email: "x", aceite: false }, "es");
  assert.ok(errors.email && errors.aceite);
  assert.notEqual(errors.email, validateContact({ ...ok, email: "x" }, "pt").email);
});

test("a phone, when given, is checked", () => {
  assert.equal(validateContact({ ...ok, telefone: "+1 415 555 0100" }, "en").telefone, undefined);
  assert.ok(validateContact({ ...ok, telefone: "123" }, "en").telefone);
});

test("message too short is refused", () => assert.ok(validateContact({ ...ok, mensagem: "oi" }, "pt").mensagem));
