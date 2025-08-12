import React, { Component } from "react";

export default class Footer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      input: "",
    };
    this.handelSubmit = this.handelSubmit.bind(this);
  }
  handelChange(event) {
    this.setState({
      input: event.target.value,
    });
  }
  handelSubmit() {
    this.props.handelSubmit(this.state.input);
    this.setState({
      input: "",
    });
  }
  render() {
    return (
      <div className="send-message d-flex m-3 ">
        <input
          type="text"
          className=" input"
          value={this.state.input}
          placeholder="write a message"
          onChange={(e) => {
            this.handelChange(e);
          }}
        />
        <button className="send-btn" onClick={this.handelSubmit}>
          send
        </button>
      </div>
    );
  }
}
