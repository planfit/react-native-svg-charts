function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
class Card extends React.PureComponent {
  constructor(...args) {
    super(...args);
    _defineProperty(this, "state", {
      hasError: false
    });
  }
  componentDidCatch(error, info) {
    console.warn(error, info);
    this.setState({
      hasError: true
    });
  }
  render() {
    const {
      hasError
    } = this.state;
    const {
      style,
      children
    } = this.props;
    return /*#__PURE__*/React.createElement(View, {
      style: [styles.container, style]
    }, hasError ? /*#__PURE__*/React.createElement(Text, null, 'Something went wrong') : children);
  }
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    shadowOffset: {
      height: 2,
      width: 2
    },
    elevation: 4,
    shadowColor: 'black',
    shadowOpacity: 0.5,
    padding: 16
  }
});
export default Card;
//# sourceMappingURL=card.js.map