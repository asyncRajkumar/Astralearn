import { Link } from "react-router-dom";

const FollowersSection = ({userData}) => {
    const connections=userData.connections;
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Followers</h2>
      {connections?.length > 0 ? (
        <ul className="space-y-2">
          {connections.map((connection) => (
            <Link
              to={`/profile/${connection.username}`}
              key={connection._id}
              className="p-2 bg-white rounded shadow flex items-center cursor-pointer"
            >
              <img
                src={connection.profilePicture}
                alt={connection.name}
                className="w-10 h-10 rounded-full mr-3"
              />
              <div>
                <span className="font-semibold">{connection.name}</span>
                <p className="text-sm text-gray-600">{connection.headline}</p>
              </div>
            </Link>
          ))}
        </ul>
      ) : (
        <p>No followers yet.</p>
      )}
    </div>
  );
};

export default FollowersSection;
