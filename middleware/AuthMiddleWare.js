const { verify } = require("jsonwebtoken");

function validateTokenMiddleware(req, res, next) {
  const rawAccessToken = req.headers.authorization;

  if (!rawAccessToken) {
    return res.status(401).json({
      message: "User is not Authenticated",
    });
  }

  const accessToken = req.headers.authorization.split(" ")[1];

  if (!accessToken || accessToken === "null") {
    return res.status(401).json({
      message: "User is not Authenticated",
    });
  }

  const verifyToken = verify(accessToken, process.env.AUTH_SECRET_KEY);

  if (verifyToken) {
    req.user = verifyToken;
    next();
  } else {
    return res.status(401).json({
      message: "User is not Authenticated",
    });
  }
}

module.exports = {
  validateTokenMiddleware,
};








// const { verify } = require("jsonwebtoken");

// function validationTokenMiddleware(req, res, next) {
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//         return res.status(401).json({
//             message: "User is not Authenticated",
//         });
//     }

//     const accessToken = authHeader.split(" ")[1];

//     try {
//         const verifiedUser = verify(accessToken, process.env.AUTH_SECRET_KEY);
//         req.user = verifiedUser;
//         next(); // Pass to next middleware or route
//     } catch (error) {
//         return res.status(401).json({
//             message: "Invalid or Expired Token",
//         });
//     }
// }

// module.exports = {
//     validationTokenMiddleware,
// };
