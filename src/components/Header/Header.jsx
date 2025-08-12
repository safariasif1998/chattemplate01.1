import React, { Component } from "react";

class Header extends Component {
  render() {
    return (
      <div className="card-header">
        {this.props.title}
        <span className="active"></span>
      </div>
    );
  }
}

export default Header;
