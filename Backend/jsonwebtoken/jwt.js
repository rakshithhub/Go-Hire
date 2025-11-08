import jwt from 'jsonwebtoken';

export const generateToken = async(userData) => {
    try {
        const token = await jwt.sign(userData, process.env.JWT_SECRET, {expiresIn: '1d'});
        return token;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export const isAuthenticated = async(req, res, next) => {
    try {
        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({
                message: "User not authentication",
                success: false
            });
        }

        const decode = await jwt.verify(token, process.env.JWT_SECRET);
        
        if(!decode){
            return res.status(401).json({
                message: "Invalid Token",
                success: false
            });
        }

        req.id = decode.userId;
        next();
    } catch (error) {
        console.log(error);
        
    }
}