import React, { Component } from "react";
import Header from "./Header/Header";
import Chats from "./Body/Chats";
import Footer from "./Footer/Footer";
import photo1 from "../img/Foto.jpg";
import photo2 from "../img/Foto2.jpg";
import { messageGenerator } from "../faker";
export default class Main extends Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "Chat",
      chats: messageGenerator(10),
      /* chats: [
        {
          type: "received",
          message: "this some text 1 about this project and from Asif",
          dateTime: "12:45:pm",
        },
        {
          type: "send",
          message: "this some text 2 about this project and from Zahra",
          dateTime: "12:45:pm",
        },
        {
          type: "received",
          message: "this some text 3 about this project and from Asif",
          dateTime: "12:45:pm",
        },
        {
          type: "send",
          message: "this some text 4 about this project and from Zahra",
          dateTime: "12:45:pm",
        },
      ], */
      gravatar: {
        user1: photo1,
        user2: photo2,
      },
    };
    this.handelScroll = this.handelScroll.bind(this);
  }
  handelScroll(event) {
    if (!event.target.scrollTop) {
      this.fetchMessages(10);
    }
  }
  fetchMessages(count) {
    this.setState((state) => {
      return {
        chats: [...messageGenerator(count), ...state.chats],
      };
    });
  }
  handelSubmit(message) {
    console.log(message);
    this.setState((state) => {
      return {
        ...state,
        chats: [
          ...state.chats,
          {
            type: "send",
            message: message,
            dateTime: new Date().toLocaleTimeString(),
          },
        ],
      };
    });
  }
  render() {
    return (
      <div className="container content">
        <div className="row">
          <div className="col-md-6 offset-3">
            <div className="card">
              {/* header */}
              <Header title={this.state.title} />
              {/* chats */}
              {
                <Chats
                  message={this.state.chats}
                  gravatar={this.state.gravatar}
                  handelScroll={this.handelScroll}
                />
              }
              {/* footer */}
              <Footer handelSubmit={this.handelSubmit.bind(this)} />
            </div>
          </div>
        </div>
      </div>
    );
  }
}
