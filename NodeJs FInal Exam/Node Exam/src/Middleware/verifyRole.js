const verifyRole = (...role) => {
    return (req, res, next) => {
        if (!role.includes(req.user.role)) {
            return res.json({ message: "access denied" })
        }
         next();
    }
   
}

module.exports = verifyRole;