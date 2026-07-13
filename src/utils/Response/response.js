
export function asyncHandler(fn) {
    return function (req, res, next) {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}
export function successResponse({res, status, data, message}) {
    return res.status(status).json({
        success: true,
        message: message || 'Success',
        data: data || null
    });
}
export function errorResponse({res, status, message, data}) {
    return res.status(status).json({  
        success: false,
        message: message || 'Error',
        data: data || null
    });
}