import { useLocation } from 'react-router-dom'
import { FriendsListView } from '~/components/FriendsListView'
import { FriendRequestsView } from '~/components/FriendRequestsView'

export default function Friends() {
  const location = useLocation()
  const isRequests = location.pathname.includes('/requests')

  return isRequests ? <FriendRequestsView /> : <FriendsListView />
}
