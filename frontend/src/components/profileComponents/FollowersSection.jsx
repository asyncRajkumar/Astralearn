const FollowersSection = ({ userData }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Followers</h2>
      {userData.followers?.length > 0 ? (
        <ul className="space-y-2">
          {userData.followers.map((follower) => (
            <li
              key={follower.id}
              className="p-2 bg-white rounded shadow flex items-center"
            >
              <img
                src={follower.avatar}
                alt={follower.name}
                className="w-10 h-10 rounded-full mr-3"
              />
              <div>
                <span className="font-semibold">{follower.name}</span>
                <p className="text-sm text-gray-600">{follower.type}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No followers yet.</p>
      )}
    </div>
  );
};

export default FollowersSection;
