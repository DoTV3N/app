# configLoader.py — triggers: insecure-deserialization
import yaml
import pickle

# yaml.load without SafeLoader — triggers: insecure-deserialization
def load_user_config(path):
    with open(path, "r") as f:
        config = yaml.load(f.read())  # Should be yaml.safe_load
    return config

# pickle.loads on untrusted data — triggers: insecure-deserialization
def restore_session(session_bytes):
    return pickle.loads(session_bytes)
