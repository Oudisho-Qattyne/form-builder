import Form from "~/components/Form";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";
import { useState } from "react";
import type { InputProps } from "~/components/input/types";

export function Welcome() {
  const [inputFields, setInnputFields] = useState<InputProps[]>([
    {
    id: '1',
    type: 'text',
    onChange: (v) => console.log('Text input:', v),
    title: 'Full Name',
    placeholder: 'Enter your full name',
    value: '',
    name: 'fullName',
    showTitle: true
  },

  // Email input with validation
  {
    id: '2',
    type: 'email',
    onChange: (v) => console.log('Email:', v),
    onError: (error) => console.log('Email error:', error),
    title: 'Email Address',
    placeholder: 'user@example.com',
    value: '',
    validation: ['required', 'email'],
    name: 'email',
    showTitle: true
  },

  // Password input
  {
    id: '3',
    type: 'password',
    onChange: (v) => console.log('Password:', v),
    title: 'Password',
    placeholder: 'Enter your password',
    value: '',
    name: 'password',
    showTitle: true
  },

  // Number input with min/max
  {
    id: '4',
    type: 'number',
    onChange: (v) => console.log('Age:', v),
    validation:['positive'],
    title: 'Age',
    placeholder: 'Enter age',
    value: 25,
    min: '0',
    max: '120',
    step: 1,
    name: 'age',
    showTitle: true
  },

  // Telephone input
  {
    id: '5',
    type: 'tel',
    onChange: (v) => console.log('Phone:', v),
    title: 'Phone Number',
    validation:['required' , 'phoneNumber'],
    placeholder: '+1 (555) 000-0000',
    value: '',
    name: 'phone',
    showTitle: true
  },

  // URL input
  {
    id: '6',
    type: 'url',
    onChange: (v) => console.log('Website:', v),
    title: 'Personal Website',
    placeholder: 'https://example.com',
    value: '',
    name: 'website',
    showTitle: true
  },

  // Date input
  {
    id: '7',
    type: 'date',
    onChange: (v) => console.log('Date:', v),
    title: 'Birth Date',
    value: '',
    min: '1900-01-01',
    max: '2024-12-31',
    name: 'birthDate',
    showTitle: true
  },

  // Select input with items
  {
    id: '8',
    type: 'select',
    onChange: (v) => console.log('Country:', v),
    title: 'Country',
    value: 'us',
    data: [
      { id: 'us', item: 'United States', value: 'us' },
      { id: 'ca', item: 'Canada', value: 'ca' },
      { id: 'uk', item: 'United Kingdom', value: 'uk' },
      { id: 'au', item: 'Australia', value: 'au' }
    ],
    name: 'country',
    showTitle: true
  },

  // Checkbox input
  {
    id: '9',
    type: 'checkbox',
    onChange: (v) => console.log('Terms accepted:', v),
    title: 'Accept Terms',
    value: false,
    name: 'terms',
    showTitle: true
  },

  // Radio input with items
  {
    id: '10',
    type: 'radio',
    onChange: (v) => console.log('Gender:', v),
    title: 'Gender',
    value: '',
    data: [
      { id: 'male', item: 'Male', value: 'male' },
      { id: 'female', item: 'Female', value: 'female' },
      { id: 'other', item: 'Other', value: 'other' }
    ],
    name: 'gender',
    showTitle: true
  },

  // Range slider
  {
    id: '11',
    type: 'range',
    onChange: (v) => console.log('Volume:', v),
    title: 'Volume',
    value: 50,
    min: '0',
    max: '100',
    step: 1,
    name: 'volume',
    showTitle: true
  },

  // Color picker
  {
    id: '12',
    type: 'color',
    onChange: (v) => console.log('Favorite color:', v),
    title: 'Favorite Color',
    value: '#007bff',
    name: 'color',
    showTitle: true
  },

  // File input
  {
    id: '13',
    type: 'file',
    onChange: (v) => console.log('File:', v),
    title: 'Profile Picture',
    value: null,
    name: 'profilePicture',
    showTitle: true
  },

  // Search input
  {
    id: '14',
    type: 'search',
    onChange: (v) => console.log('Search:', v),
    title: 'Search',
    placeholder: 'Type to search...',
    value: '',
    name: 'search',
    showTitle: true
  },

  // Disabled input
  {
    id: '15',
    type: 'text',
    onChange: (v) => console.log('Disabled input:', v),
    title: 'Read-only Field',
    placeholder: 'This field is disabled',
    value: 'Pre-filled value',
    disabled: true,
    name: 'readonly',
    showTitle: true
  },

  // DateTime-local input
  {
    id: '16',
    type: 'datetime-local',
    onChange: (v) => console.log('Appointment:', v),
    title: 'Appointment Date & Time',
    value: '',
    name: 'appointment',
    showTitle: true
  },

  // Time input
  {
    id: '17',
    type: 'time',
    onChange: (v) => console.log('Meeting time:', v),
    title: 'Meeting Time',
    value: '09:00',
    name: 'meetingTime',
    showTitle: true
  },

  // Input with error state
  {
    id: '18',
    type: 'text',
    onChange: (v) => console.log('Username:', v),
    onError: (error) => console.log('Username error:', error),
    title: 'Username',
    placeholder: 'Enter username',
    value: 'invalid@username',
    error: 'Username cannot contain special characters',
    validation: ['required', 'username'],
    name: 'username',
    showTitle: true
  },

  // Input with icon (assuming you have icons)
  {
    id: '19',
    type: 'text',
    onChange: (v) => console.log('Search with icon:', v),
    title: 'Search with Icon',
    placeholder: 'Search...',
    value: '',
    icon: <span>🔍</span>, // Replace with actual icon component
    name: 'searchWithIcon',
    showTitle: true
  }
  ])
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <Form inputFields={inputFields} onSubmit={() => { }}  title="test"/>
    </main>
  );
}

