function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import React from 'react';
import { Line } from 'react-native-svg';
class HorizontalLine extends React.Component {
  render() {
    const {
      y,
      value,
      ...other
    } = this.props;
    return /*#__PURE__*/React.createElement(Line, _extends({
      x1: '0%',
      x2: '100%',
      y1: y(value),
      y2: y(value)
    }, other));
  }
}
HorizontalLine.defaultProps = {
  stroke: 'black'
};
export default HorizontalLine;
//# sourceMappingURL=horizontal-line.js.map