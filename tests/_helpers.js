function fail(message) {
  throw new Error(`\n❌ Requirement Not Met:\n👉 ${message}\n`);
}

module.exports = { fail };
