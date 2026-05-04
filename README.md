# GitHub Profile Viewer

## Overview

The GitHub Profile Viewer is a web-based application that allows users to search for any GitHub profile and view relevant information such as user details, statistics, and repositories. The application uses the GitHub REST API to fetch real-time data and presents it in a structured and visually clean interface.



## Features

* Search GitHub users by username
* Display profile details including avatar, name, bio, and location
* Show followers, following, and repository count
* Display top repositories dynamically
* Loading indicator during API requests
* Error handling for invalid usernames
* Smooth UI transitions and animations



## Technologies Used

* HTML for structuring the application
* CSS for styling and layout design
* JavaScript for functionality and API handling
* GitHub REST API for fetching user data



## Project Structure

GitHub-Profile-Viewer/
│── index.html
│── style.css
│── script.js
│── README.md
└── assets/
    └── screenshots/




## Application Workflow

1. The user enters a GitHub username in the input field.
2. On clicking the search button, a request is sent to the GitHub API.
3. The application fetches user profile data.
4. The profile section is updated dynamically with fetched information.
5. Repository data is fetched and displayed (top 6 repositories).
6. In case of an invalid username, an error message is displayed.



## Technical Implementation

* The application uses the Fetch API with async/await for asynchronous operations.
* DOM manipulation is used to update UI elements dynamically.
* CSS classes are used to control visibility (loading, error, profile display).
* A fade-in effect is implemented for smooth rendering of profile data.
* Repository data is limited using array slicing for better readability.



