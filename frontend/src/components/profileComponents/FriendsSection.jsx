const FriendsSection = ({ userData }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Friends List</h2>
      {userData.friends?.length > 0 ? (
        <ul className="space-y-2">
          {userData.friends.map((friend) => (
            <li
              key={friend.id}
              className="p-2 bg-white rounded shadow flex items-center"
            >
              <img
                src={friend.avatar}
                alt={friend.name}
                className="w-10 h-10 rounded-full mr-3"
              />
              <span>{friend.name}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>No friends added yet.</p>
      )}
    </div>
  );
};

export default FriendsSection;
