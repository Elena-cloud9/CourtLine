from sqlalchemy import Column, Integer, String, Text, Date, DateTime, Numeric
from database import Base
from datetime import datetime


class Application(Base):

    __tablename__ = "applications"

    id = Column(Integer, primary_key=True)

    name = Column(String)

    phone = Column(String)

    telegram = Column(String)

    price = Column(String)

    type = Column(String)

    coach = Column(String)

    court = Column(String)

    source = Column(String)

    message = Column(Text)


class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True)

    name = Column(String(100), nullable=False)

    phone = Column(String(30), nullable=False)

    telegram = Column(String(100))

    birthday = Column(Date)

    created_at = Column(DateTime, default=datetime.now)

class Coach(Base):

    __tablename__ = "coaches"

    id = Column(Integer, primary_key=True)

    name = Column(String(100), nullable=False)

    experience = Column(Integer)

    description = Column(Text)

    photo = Column(String(255))

    created_at = Column(DateTime, default=datetime.now)

class Court(Base):

    __tablename__ = "courts"

    id = Column(Integer, primary_key=True)

    name = Column(String(100))

    location = Column(String(255))

    type = Column(String(50))

    price_hour = Column(Numeric(10,2))


class Event(Base):

    __tablename__ = "events"

    id = Column(Integer, primary_key=True)

    title = Column(String(150))

    description = Column(Text)

    start_date = Column(Date)

    end_date = Column(Date)

    location = Column(String(255))

    price = Column(Numeric(10,2))

    image = Column(String(255))


class Certificate(Base):

    __tablename__ = "certificates"

    id = Column(Integer, primary_key=True)

    buyer_name = Column(String(100))

    receiver_name = Column(String(100))

    amount = Column(Numeric(10,2))

    message = Column(Text)

    status = Column(String(30), default="created")

    created_at = Column(DateTime, default=datetime.now)