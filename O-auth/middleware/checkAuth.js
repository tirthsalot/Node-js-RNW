import httpError from "./httpError.js";

const checkAuth = (req, res, next) => {
    try {
        if (!req.user) {
            return res.redirect("/");
        }

        next();
    } catch (error) {
        next(new httpError(error.message, 500));
    }
};


export default checkAuth