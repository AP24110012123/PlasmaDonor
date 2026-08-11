const roleProtect = (roles) => {
  return (req, res, next) => {
    if (req.user && roles.includes(req.user.role)) {
      next();
    } else {
      res.status(403).json({ message: `Access denied, requires one of roles: ${roles.join(', ')}` });
    }
  };
};

export { roleProtect };
