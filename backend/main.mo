import Int "mo:core/Int";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Time "mo:core/Time";

actor {
  type Reservation = {
    name : Text;
    phone : Text;
    date : Text;
    time : Text;
    numGuests : Nat;
    timestamp : Time.Time;
  };

  module Reservation {
    public func compare(res1 : Reservation, res2 : Reservation) : Order.Order {
      Int.compare(res1.timestamp, res2.timestamp);
    };
  };

  type Message = {
    name : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module Message {
    public func compare(msg1 : Message, msg2 : Message) : Order.Order {
      Int.compare(msg1.timestamp, msg2.timestamp);
    };
  };

  let reservations = Map.empty<Time.Time, Reservation>();
  let messages = Map.empty<Time.Time, Message>();

  public shared ({ caller }) func submitReservation(name : Text, phone : Text, date : Text, time : Text, numGuests : Nat) : async () {
    let timestamp = Time.now();
    let reservation : Reservation = {
      name;
      phone;
      date;
      time;
      numGuests;
      timestamp;
    };
    reservations.add(timestamp, reservation);
  };

  public shared ({ caller }) func submitMessage(name : Text, phone : Text, message : Text) : async () {
    let timestamp = Time.now();
    let newMessage : Message = {
      name;
      phone;
      message;
      timestamp;
    };
    messages.add(timestamp, newMessage);
  };

  public query ({ caller }) func getAllReservations() : async [Reservation] {
    reservations.values().toArray().sort();
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    messages.values().toArray().sort();
  };
};
