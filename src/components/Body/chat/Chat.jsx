import React, { Component } from "react";

export default class Chat extends Component {
  render() {
    console.log(this.props.gravatar);
    return (
      <div className="card-body height3">
        <ul className="chat-list">
          <li className={this.props.type == "receive" ? "in" : "out"}>
            <div className="chat-img">
              <img src={this.props.gravatar} alt="sunil" />
            </div>
            <div className="chat-body">
              <div className="chat-message">
                <p>{this.props.message}</p>
                <span className="datetime">{this.props.dateTime}</span>
              </div>
            </div>
          </li>
          {/* <li className="out">
            <div className="chat-img">
              <img src="/img/Foto2.jpg" alt="sunil" />
            </div>
            <div className="chat-body">
              <div className="chat-message">
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <span className="datetime">12:45 pm</span>
              </div>
            </div>
          </li>
          <li className="in">
            <div className="chat-img">
              <img src="/img/Foto.jpg" alt="sunil" />
            </div>
            <div className="chat-body">
              <div className="chat-message">
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <span className="datetime">12:45 pm</span>
              </div>
            </div>
          </li>
          <li className="out">
            <div className="chat-img">
              <img src="/img/Foto2.jpg" alt="sunil" />
            </div>
            <div className="chat-body">
              <div className="chat-message">
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <span>12:45 pm</span>
              </div>
            </div>
          </li>
          <li className="in">
            <div className="chat-img">
              <img src="/img/Foto.jpg" alt="sunil" />
            </div>
            <div className="chat-body">
              <div className="chat-message">
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <span className="datetime">12:45 pm</span>
              </div>
            </div>
          </li>
          <li className="out">
            <div className="chat-img">
              <img src="/img/Foto2.jpg" alt="sunil" />
            </div>
            <div className="chat-body">
              <div className="chat-message">
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <span className="datetime">12:45 pm</span>
              </div>
            </div>
          </li> */}
        </ul>
      </div>
    );
  }
}
