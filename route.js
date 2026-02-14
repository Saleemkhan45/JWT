const AccessToken = jwt.sign(
    {id: user._id},
    process.env.ACCESS_SECRET,
    {expiresIn: "1h"}
)
const refreshToken = jwt.sign(
    {id: user._id},
    process.env.REFRESH_SECRET,
    {expiresIn: "7"}
)
res.cookie("refresh", refreshToken, {
    httplyOnly: true,
    secure: true,
    sameSite: true,
})

const verifyToken = (req, res, next) => {
 const token = req.headers.authorization;
 
}