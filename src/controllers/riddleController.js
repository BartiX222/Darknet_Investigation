    const crypto = require('../crypto/encrypt');

exports.level1 = (req, res) => {
    res.render('pages/levels/lvl1', { description: 'Ile to 2+2?' });
};

exports.level2 = (req, res) => {
    if(req.query.answer === 'cien') {
        return res.redirect('/riddles/4/cien');
    }
    res.render('pages/levels/lvl2');
}

exports.level3 = (req, res) => {
    res.render('pages/levels/lvl3');
}
exports.level4 = (req, res) => {
    res.render('pages/levels/lvl4');
}
