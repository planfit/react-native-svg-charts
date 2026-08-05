"use strict";

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { jsx as _jsx } from "react/jsx-runtime";
class Card extends React.PureComponent {
  state = {
    hasError: false
  };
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
    return /*#__PURE__*/_jsx(View, {
      style: [styles.container, style],
      children: hasError ? /*#__PURE__*/_jsx(Text, {
        children: 'Something went wrong'
      }) : children
    });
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