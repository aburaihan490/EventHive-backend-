export const asyncHandler = (callback) => {
    return async (req, res, next) => {
        try {
            await callback(req, res, next);
        }
        catch (error) {
            next(error);
        }
    };
};
//# sourceMappingURL=asyncHandler.js.map