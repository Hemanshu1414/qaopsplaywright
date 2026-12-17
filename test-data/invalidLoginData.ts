export const invalidLoginData = [

  {
    testCaseId: 'TC_LOGIN_02',
    description: 'Invalid Username',
    username: 'InvalidUser',
    password: 'admin123',
    expectedError: 'Invalid credentials',
    requiredCount: 0
  },

  {
    testCaseId: 'TC_LOGIN_03',
    description: 'Invalid Password',
    username: 'Admin',
    password: 'wrong123',
    expectedError: 'Invalid credentials',
    requiredCount: 0
  },

  {
    testCaseId: 'TC_LOGIN_04',
    description: 'Invalid Username and Password',
    username: 'InvalidUser',
    password: 'wrong123',
    expectedError: 'Invalid credentials',
    requiredCount: 0
  },

  {
    testCaseId: 'TC_LOGIN_05',
    description: 'Empty Username',
    username: '',
    password: 'admin123',
    expectedError: 'Required',
    requiredCount: 1
  },

  {
    testCaseId: 'TC_LOGIN_06',
    description: 'Empty Password',
    username: 'Admin',
    password: '',
    expectedError: 'Required',
    requiredCount: 1
  },

  {
    testCaseId: 'TC_LOGIN_07',
    description: 'Empty Username and Password',
    username: '',
    password: '',
    expectedError: 'Required',
    requiredCount: 2
  }

];