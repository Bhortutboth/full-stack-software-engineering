# Core System Design Document

## 1. User Stories

1. As a user, I want to create an account so that I can access the platform.
2. As a user, I want to browse available communities so that I can find groups matching my interests.
3. As a user, I want to search communities by name so that I can quickly find a specific community.
4. As a user, I want to view community details so that I can understand its purpose before joining.
5. As a user, I want to create a community so that I can bring people together around a shared interest.
6. As a community owner, I want to manage my community so that it remains organized.
7. As a community member, I want to create posts so that I can share information with other members.
8. As a community member, I want to view community events so that I can participate in activities.

## 2. Roles

### 2.1 Platform-Level Roles

- Administrator: Manages the overall platform, users, communities, and system operations.
- User: Registers, browses communities, searches communities, and creates communities.

### 2.2 Community-Level Roles

- Owner: Creates and manages a community and controls its settings.
- Moderator: Helps manage community activities and maintain appropriate conduct.
- Member: Participates in discussions, views posts, and attends community events.

## 3. Entities

The core system contains five main entities.

### 3.1 User

Represents a person registered on the platform.

Fields:
- id: string
- fullName: string
- email: string
- createdAt: Date

### 3.2 Community

Represents a group created around a shared interest or purpose.

Fields:
- id: string
- name: string
- description: string
- type: string
- createdAt: Date

### 3.3 Membership

Connects a user to a community and defines their community role.

Fields:
- id: string
- userId: string
- communityId: string
- role: string
- joinedAt: Date

### 3.4 Post

Represents content shared by a user within a community.

Fields:
- id: string
- communityId: string
- authorId: string
- content: string
- createdAt: Date

### 3.5 Event

Represents an activity organized within a community.

Fields:
- id: string
- communityId: string
- title: string
- description: string
- startsAt: Date
- createdAt: Date

## 4. API

Base URL: /api

| Method | Endpoint | Description | Expected Response |
|--------|----------|-------------|-------------------|
| GET | /api/communities | Retrieve all communities | 200 OK |
| GET | /api/communities?search=name | Search communities by name | 200 OK |
| GET | /api/communities/:id | Retrieve a community by ID | 200 OK or 404 Not Found |
| POST | /api/communities | Create a new community | 201 Created |

### API Details

#### GET /api/communities

Returns all available communities.

An optional search query parameter filters communities by name.

Example:
GET /api/communities?search=technology

#### GET /api/communities/:id

Returns a single community using its unique ID.

Returns 404 Not Found if the community does not exist.

#### POST /api/communities

Creates a new community.

Example request body:

{
  "name": "Technology Community",
  "description": "A community for technology enthusiasts.",
  "type": "Technology"
}

Returns the newly created community with its generated ID and creation date.

### Storage Strategy

The initial Communities Module uses an in-memory array inside CommunitiesService.

Data is temporary and will be lost when the server restarts.

The service will provide the storage operations so that the implementation can later be replaced with MongoDB without changing the controller.
