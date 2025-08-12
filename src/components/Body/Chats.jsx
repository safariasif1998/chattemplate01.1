import React, { Component } from "react";
import Chat from "./chat/Chat";

export default class Chats extends Component {
  chatListWrapper = React.createRef();
  getSnapshotBeforeUpdate(prevProps, prevState) {
    if (prevProps.message.length !== this.props.message.length) {
      return this.chatListWrapper.current.scrollHeight;
    }
    return null;
  }
  componentDidUpdate(prevProps, prevState, snapshot) {
    if (null !== snapshot) {
      const wrapper = this.chatListWrapper.current;
      wrapper.scrollTop = wrapper.scrollHeight - snapshot;
    }
  }
  render() {
    const chats = this.props.message.map((chat, index) => {
      return (
        <Chat
          key={index}
          type={chat.type}
          message={chat.message}
          dateTime={chat.time}
          gravatar={
            "receive" == chat.type
              ? this.props.gravatar.user1
              : this.props.gravatar.user2
          }
        />
      );
    });
    return (
      <div
        className="chats-container"
        onScroll={this.props.handelScroll}
        ref={this.chatListWrapper}
      >
        {chats}
      </div>
    );
  }
}
