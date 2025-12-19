function simplifyBalances(balances) {
  const net = {};

  balances.forEach(({ from_user, to_user, amount }) => {
    net[from_user] = (net[from_user] || 0) - amount;
    net[to_user] = (net[to_user] || 0) + amount;
  });

  return net;
}

module.exports = { simplifyBalances };
