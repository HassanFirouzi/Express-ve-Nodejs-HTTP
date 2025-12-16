const bodyParser = (req) => {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on("data", chunk => {
      body = body + chunk.toString();
    });

    req.on("end", () => {
      const parsed = JSON.parse(body);
      resolve(parsed);
    });
  });
};

module.exports = bodyParser;
