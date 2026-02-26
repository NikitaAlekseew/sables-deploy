import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { MainPage } from '@/pages/main'
import { UseReducerPage } from '@/pages/use-reducer'
import { PostsPage } from '@/pages/posts'
import { MemoPage } from '@/pages/memo'
import { FormValidationPage } from '@/pages/form-validation'
import { FlappyBirdPage } from '@/pages/flappy-bird'
import { ChatPage } from '@/pages/chat'
import { AuthPage } from '@/pages/auth'
import { Providers } from '@/app/providers'

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Providers>
        <Layout />
      </Providers>
    ),
    children: [
      {
        path: '/',
        element: <MainPage />
      },
      {
        path: '/useReducer',
        element: <UseReducerPage />
      },
      {
        path: '/posts',
        element: <PostsPage />
      },
      {
        path: '/memo',
        element: <MemoPage />
      },
      {
        path: '/basicFormValidation',
        element: <FormValidationPage />
      },
      {
        path: '/flappy',
        element: <FlappyBirdPage />
      },
      {
        path: '/chat',
        element: <ChatPage />
      },
      {
        path: '/auth',
        element: <AuthPage />
      }
    ]
  }
])
