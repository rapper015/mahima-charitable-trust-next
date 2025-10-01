import Message from '@/components/Message/Message';
import { getWeeklyMessage } from '@/lib/getWeeklyMessage';
import React from 'react'

export default async function Page() {
const message = await getWeeklyMessage();
// console.log(message)
  return (
    <Message message={message} title={'Weekly Message'}/>
    
  )
}
