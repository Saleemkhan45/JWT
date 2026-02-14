// const verify = (req, res, next) => {
//     const token = req.headers.authorization;

//     try {
//         const decoded = jwt.verify(token, process.envACCESS_SECRET);
//         req.userId = decoded.id;
//         next()
//     }catch {
//         res.status(401).json({message: "Access expired"})
//     }
// }

const verify = (req, res, next) => {
    const token = req.headers.authorization;

    try {
        const decoded = jwt.verify(token, process.env.PROCESS_SECRET);
        req.userId = decoded.id;
        next();

    }catch {
        res.status(401).json({message: "Access expired"})
    }
}