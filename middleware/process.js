module.exports.multerProcess = (func) => {
  return function(req, res, next) {
    func(req, res, next);
  }
}
