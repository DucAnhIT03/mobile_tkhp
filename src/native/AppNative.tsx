import 'react-native-gesture-handler';
import React, { useEffect, useMemo, useState } from 'react';
import { NavigationContainer, DarkTheme, useNavigation, useRoute } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, TextInput, Pressable, Image, FlatList, ScrollView, SafeAreaView, Modal, Alert, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Video, ResizeMode } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';

type TabType = 'posts' | 'reels' | 'tagged';

type RootStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  SignUp: undefined;
  Main: undefined;
  Create: undefined;
  ChatDetail: { id: string };
  VideoCall: { id: string };
  EditProfile: undefined;
  Connections: undefined;
  ActivityHistory: undefined;
  Settings: undefined;
  StoryViewer: { id: string };
};

type MainTabParamList = {
  Feed: undefined;
  Search: undefined;
  Reels: undefined;
  Chats: undefined;
  Profile: undefined;
};

type CreateTabType = 'Post' | 'Video' | 'Story' | 'Live';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const stories = [
  { id: '1', user: 'Your Story', image: 'https://i.pravatar.cc/150?img=11', isUser: true, hasStory: false },
  { id: '2', user: 'alex_chen', image: 'https://i.pravatar.cc/150?img=12', hasStory: true },
  { id: '3', user: 'sarah.j', image: 'https://i.pravatar.cc/150?img=32', hasStory: true },
  { id: '4', user: 'mike.travels', image: 'https://i.pravatar.cc/150?img=47', hasStory: true },
  { id: '5', user: 'emma_w', image: 'https://i.pravatar.cc/150?img=5', hasStory: true },
  { id: '6', user: 'david.dev', image: 'https://i.pravatar.cc/150?img=8', hasStory: true },
];

const initialPosts = [
  { id: '1', user: 'alex_chen', userImage: 'https://i.pravatar.cc/150?img=12', location: 'Seattle, Washington', image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=1000&auto=format&fit=crop', likes: 1234, caption: 'Exploring the beautiful Pacific Northwest! 🌲✨', comments: 42, time: '2 HOURS AGO', isLiked: false, isSaved: false },
  { id: '2', user: 'sarah.j', userImage: 'https://i.pravatar.cc/150?img=32', location: 'Paris, France', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1000&auto=format&fit=crop', likes: 892, caption: 'Café hopping in Le Marais ☕️🥐', comments: 15, time: '5 HOURS AGO', isLiked: true, isSaved: true },
];

const profilePostsData = [
  { id: '1', image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400&auto=format&fit=crop', isCarousel: true },
  { id: '2', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&auto=format&fit=crop', isCarousel: false },
  { id: '3', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop', isCarousel: true },
  { id: '4', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop', isCarousel: false },
  { id: '5', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop', isCarousel: false },
  { id: '6', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop', isCarousel: true },
];

const profileReelsData = [
  { id: '1', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', views: '15.4K' },
  { id: '2', image: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?q=80&w=400&auto=format&fit=crop', views: '1.2M' },
  { id: '3', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop', views: '324K' },
  { id: '4', image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400&auto=format&fit=crop', views: '12K' },
];

const profileTaggedData = [
  { id: '1', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop', isCarousel: false },
  { id: '2', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop', isCarousel: true },
];

const searchCategories = ['For You', 'Trending', 'Music', 'Comedy', 'Gaming', 'Food', 'Dance', 'Beauty', 'Sports'];

const exploreItems = [
  { id: '1', type: 'video', url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop', views: '1.2M' },
  { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1516280440502-62b210214eb7?q=80&w=1000&auto=format&fit=crop', views: '890K' },
  { id: '3', type: 'video', url: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=1000&auto=format&fit=crop', views: '2.4M' },
  { id: '4', type: 'image', url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop', views: '500K' },
  { id: '5', type: 'video', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop', views: '3.1M' },
  { id: '6', type: 'image', url: 'https://images.unsplash.com/photo-1504609774734-ee3874f6ce4a?q=80&w=1000&auto=format&fit=crop', views: '120K' },
  { id: '7', type: 'video', url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop', views: '4.5M' },
  { id: '8', type: 'image', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop', views: '670K' },
  { id: '9', type: 'video', url: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1000&auto=format&fit=crop', views: '900K' },
  { id: '10', type: 'image', url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1000&auto=format&fit=crop', views: '2.1M' },
  { id: '11', type: 'video', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop', views: '3.3M' },
  { id: '12', type: 'image', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop', views: '1.1M' },
];

const chatsData = [
  { id: '1', name: 'Alex Johnson', message: 'Just saw the new video!', time: '10:30 AM', unread: 2, avatar: 'https://i.pravatar.cc/150?img=11', online: true },
  { id: '2', name: 'Sarah Lee', message: 'Are you coming to the...', time: 'Yesterday', unread: 5, avatar: 'https://i.pravatar.cc/150?img=5', online: true },
  { id: '3', name: 'Sarah Lee', message: 'Are you coming to the...', time: 'Yesterday', unread: 5, avatar: 'https://i.pravatar.cc/150?img=8', online: false },
  { id: '4', name: 'Sarah Luna', message: 'Event details shared...', time: 'Mon', unread: 1, avatar: 'https://i.pravatar.cc/150?img=9', online: true },
  { id: '5', name: 'Community Group', message: 'Event details shared...', time: 'Mon', unread: 1, avatar: 'https://i.pravatar.cc/150?img=10', online: true },
  { id: '6', name: 'Comn Laby', message: 'Event details shared...', time: 'Mon', unread: 2, avatar: 'https://i.pravatar.cc/150?img=12', online: true },
  { id: '7', name: 'TikTok Trends', message: 'New viral sound...', time: 'Sun', unread: '9+', avatar: 'https://i.pravatar.cc/150?img=16', online: false },
];

const reelsData = [
  {
    id: '1',
    video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    user: 'travel_diaries',
    description: 'Beautiful sunset at the beach 🌅 #nature #sunset #travel',
    music: 'Original Audio - travel_diaries',
    likes: '1.2M',
    comments: '4,231',
    shares: '12K',
    avatar: 'https://i.pravatar.cc/150?img=32',
    isLiked: false,
    poster: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '2',
    video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    user: 'tech_guru',
    description: 'Testing the new drone! 🚁 #tech #drone #gadgets',
    music: 'Trending Song - Artist',
    likes: '890K',
    comments: '1,023',
    shares: '5K',
    avatar: 'https://i.pravatar.cc/150?img=11',
    isLiked: true,
    poster: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '3',
    video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    user: 'foodie_adventures',
    description: 'Making the perfect pasta 🍝 #food #cooking #pasta',
    music: 'Italian Cooking Music',
    likes: '2.5M',
    comments: '12K',
    shares: '45K',
    avatar: 'https://i.pravatar.cc/150?img=47',
    isLiked: false,
    poster: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop',
  },
];

const storyViewerData = [
  { id: '2', user: 'alex_chen', avatar: 'https://i.pravatar.cc/150?img=12', image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=1000&auto=format&fit=crop', time: '2h' },
  { id: '3', user: 'sarah.j', avatar: 'https://i.pravatar.cc/150?img=32', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1000&auto=format&fit=crop', time: '5h' },
  { id: '4', user: 'mike.travels', avatar: 'https://i.pravatar.cc/150?img=47', image: 'https://images.unsplash.com/photo-1506744626753-eda8151a7471?q=80&w=1000&auto=format&fit=crop', time: '8h' },
  { id: '5', user: 'emma_w', avatar: 'https://i.pravatar.cc/150?img=5', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1000&auto=format&fit=crop', time: '12h' },
  { id: '6', user: 'david.dev', avatar: 'https://i.pravatar.cc/150?img=8', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop', time: '15h' },
];

const initialNativeComments = [
  { id: 1, user: 'sarah.j', userImage: 'https://i.pravatar.cc/150?img=32', text: 'This is so beautiful! 😍', time: '2h', likes: 12, isLiked: false },
  { id: 2, user: 'mike.travels', userImage: 'https://i.pravatar.cc/150?img=47', text: 'Wow, amazing shot!', time: '1h', likes: 5, isLiked: true },
  { id: 3, user: 'emma_w', userImage: 'https://i.pravatar.cc/150?img=5', text: 'Need to go there ASAP 🔥', time: '45m', likes: 0, isLiked: false },
  { id: 4, user: 'david.dev', userImage: 'https://i.pravatar.cc/150?img=8', text: 'What camera did you use?', time: '10m', likes: 2, isLiked: false },
];

function LoginScreen() {
  const navigation = useNavigation<any>();
  return (
    <LinearGradient colors={['#7e22ce', '#ec4899', '#f97316']} style={styles.loginRoot}>
      <SafeAreaView style={styles.loginSafeArea}>
        <View style={styles.loginInner}>
          <View style={styles.logoWrap}>
            <View style={styles.logoOuter}>
              <View style={styles.logoInnerRing}>
                <View style={styles.logoCenter}>
                  <View style={styles.logoDot} />
                  <View style={styles.logoTail} />
                </View>
              </View>
              <View style={styles.logoCapsule}><View style={styles.logoCapsuleInner} /></View>
            </View>
            <Text style={styles.brand}>ConnectDucAnh</Text>
          </View>

          <View style={styles.welcomeWrap}>
            <Text style={styles.welcome}>Welcome Back!</Text>
            <Text style={styles.sub}>Sign in to continue.</Text>
          </View>

          <View style={styles.inputWrap}>
            <Ionicons name="phone-portrait-outline" color="#ffffffaa" size={18} />
            <TextInput placeholder="Phone number or Email" placeholderTextColor="#ffffffaa" style={styles.input} />
          </View>
          <View style={[styles.inputWrap, styles.inputWrapGap]}>
            <Ionicons name="lock-closed-outline" color="#ffffffaa" size={18} />
            <TextInput placeholder="Password" placeholderTextColor="#ffffffaa" secureTextEntry style={styles.input} />
            <Pressable onPress={() => navigation.navigate('ForgotPassword')}><Text style={styles.linkMini}>Forgot?</Text></Pressable>
          </View>

          <Pressable style={styles.loginBtn} onPress={() => navigation.replace('Main')}>
            <Text style={styles.loginBtnText}>Login</Text>
            <Ionicons name="arrow-up-outline" color="#ec4899" size={20} />
          </Pressable>

          <View style={styles.orRow}><View style={styles.orLine} /><Text style={styles.orText}>or continue with</Text><View style={styles.orLine} /></View>

          <View style={styles.socialRow}>
            <Pressable style={styles.socialBtn}><Ionicons name="logo-apple" color="#000" size={24} /></Pressable>
            <Pressable style={styles.socialBtn}><Text style={styles.socialGoogle}>G</Text></Pressable>
            <Pressable style={styles.socialBtn}><Ionicons name="logo-facebook" color="#1877F2" size={24} /></Pressable>
          </View>

          <Pressable onPress={() => navigation.navigate('SignUp')}><Text style={styles.signupText}>Don't have an account? Sign Up</Text></Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

function ForgotPasswordScreen() {
  const navigation = useNavigation<any>();
  const [identifier, setIdentifier] = useState('');

  const handleReset = () => {
    if (!identifier.trim()) return;
    Alert.alert('Success', 'Password reset link sent to your email/phone!', [
      { text: 'OK', onPress: () => navigation.navigate('Login') },
    ]);
  };

  return (
    <LinearGradient colors={['#7e22ce', '#ec4899', '#f97316']} style={styles.loginRoot}>
      <SafeAreaView style={styles.forgotSafeArea}>
        <View style={styles.forgotTopNav}>
          <Pressable onPress={() => navigation.navigate('Login')} style={styles.forgotBackBtn}>
            <Ionicons name="arrow-back" color="#fff" size={28} />
          </Pressable>
        </View>

        <View style={styles.forgotContent}>
          <View style={styles.forgotLockWrap}>
            <View style={styles.forgotLockCircle}>
              <Ionicons name="lock-closed-outline" color="#fff" size={46} />
            </View>
          </View>

          <View style={styles.forgotTextWrap}>
            <Text style={styles.forgotTitle}>Trouble logging in?</Text>
            <Text style={styles.forgotDesc}>Enter your email, phone, or username and we'll send you a link to get back into your account.</Text>
          </View>

          <View style={styles.forgotInputWrap}>
            <TextInput
              value={identifier}
              onChangeText={setIdentifier}
              placeholder="Email, Phone, or Username"
              placeholderTextColor="#ffffffb3"
              style={styles.forgotInput}
            />
          </View>

          <Pressable style={styles.loginBtn} onPress={handleReset}>
            <Text style={styles.loginBtnText}>Send Login Link</Text>
            <Ionicons name="arrow-up-outline" color="#ec4899" size={20} />
          </Pressable>

          <View style={styles.forgotOrRow}><View style={styles.orLine} /><Text style={styles.forgotOrText}>OR</Text><View style={styles.orLine} /></View>

          <Pressable onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.forgotCreateText}>Create New Account</Text>
          </Pressable>
        </View>

        <View style={styles.forgotBottomBar}>
          <Pressable onPress={() => navigation.navigate('Login')}>
            <Text style={styles.forgotBackToLogin}>Back to Login</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

function SignUpScreen() {
  const navigation = useNavigation<any>();

  return (
    <LinearGradient colors={['#7e22ce', '#ec4899', '#f97316']} style={styles.loginRoot}>
      <SafeAreaView style={styles.forgotSafeArea}>
        <View style={styles.forgotTopNav}>
          <Pressable onPress={() => navigation.navigate('Login')} style={styles.forgotBackBtn}>
            <Ionicons name="arrow-back" color="#fff" size={28} />
          </Pressable>
        </View>

        <View style={styles.signupContent}>
          <View style={styles.forgotTextWrap}>
            <Text style={styles.signupTitle}>Create Account</Text>
            <Text style={styles.signupSubtitle}>Sign up to get started!</Text>
          </View>

          <View style={styles.inputWrap}>
            <Ionicons name="person-outline" color="#ffffffaa" size={18} />
            <TextInput placeholder="Full Name" placeholderTextColor="#ffffffaa" style={styles.input} />
          </View>

          <View style={[styles.inputWrap, styles.inputWrapGap]}>
            <Ionicons name="mail-outline" color="#ffffffaa" size={18} />
            <TextInput placeholder="Email Address" placeholderTextColor="#ffffffaa" style={styles.input} keyboardType="email-address" autoCapitalize="none" />
          </View>

          <View style={[styles.inputWrap, styles.inputWrapGap]}>
            <Ionicons name="lock-closed-outline" color="#ffffffaa" size={18} />
            <TextInput placeholder="Password" placeholderTextColor="#ffffffaa" secureTextEntry style={styles.input} />
          </View>

          <Pressable style={styles.loginBtn} onPress={() => navigation.replace('Main')}>
            <Text style={styles.loginBtnText}>Sign Up</Text>
            <Ionicons name="arrow-up-outline" color="#ec4899" size={20} />
          </Pressable>

          <View style={styles.orRow}><View style={styles.orLine} /><Text style={styles.orText}>or sign up with</Text><View style={styles.orLine} /></View>

          <View style={styles.socialRowTight}>
            <Pressable style={styles.socialBtnSmall}><Ionicons name="logo-apple" color="#000" size={22} /></Pressable>
            <Pressable style={styles.socialBtnSmall}><Text style={styles.socialGoogleSmall}>G</Text></Pressable>
            <Pressable style={styles.socialBtnSmall}><Ionicons name="logo-facebook" color="#1877F2" size={22} /></Pressable>
          </View>

          <Pressable onPress={() => navigation.navigate('Login')}>
            <Text style={styles.signupAlreadyText}>Already have an account? <Text style={styles.signupAlreadyBold}>Log In</Text></Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

function FeedScreen() {
  const navigation = useNavigation<any>();
  const [posts, setPosts] = useState(initialPosts);
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const toggleLike = (postId: string) => {
    setPosts((prev) => prev.map((post) => (
      post.id === postId
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    )));
  };

  const toggleSave = (postId: string) => {
    setPosts((prev) => prev.map((post) => (post.id === postId ? { ...post, isSaved: !post.isSaved } : post)));
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.feedHeader}>
        <Text style={styles.feedTitle}>ConnectDucAnh</Text>
        <View style={styles.headerRight}>
          <Pressable style={styles.iconWrap} onPress={() => setIsNotificationsOpen(true)}>
            <Ionicons name="notifications-outline" color="#fff" size={24} />
            <View style={styles.iconBadge}><Text style={styles.iconBadgeText}>5</Text></View>
          </Pressable>
          <Pressable style={styles.iconWrap} onPress={() => navigation.navigate('Chats')}>
            <Ionicons name="chatbubble-outline" color="#fff" size={24} />
            <View style={styles.iconBadge}><Text style={styles.iconBadgeText}>3</Text></View>
          </Pressable>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesRow} contentContainerStyle={styles.storiesContent}>
        {stories.map((s) => (
          <Pressable
            key={s.id}
            style={styles.story}
            onPress={() => {
              if ((s as any).isUser) {
                navigation.navigate('Create');
                return;
              }
              navigation.navigate('StoryViewer', { id: s.id });
            }}
          >
            <View style={[styles.storyRing, (s as any).hasStory ? styles.storyRingActive : null]}>
              <View style={styles.storyInner}>
                <Image source={{ uri: s.image }} style={styles.storyImg} />
                {(s as any).isUser ? (
                  <View style={styles.storyAdd}><Ionicons name="add" color="#fff" size={13} /></View>
                ) : null}
              </View>
            </View>
            <Text style={styles.storyText}>{s.user}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            <View style={styles.postHead}>
              <View style={styles.postUserWrap}>
                <Image source={{ uri: item.userImage }} style={styles.avatar} />
                <View>
                  <Text style={styles.user}>{item.user}</Text>
                  <Text style={styles.location}>{item.location}</Text>
                </View>
              </View>
              <Ionicons name="ellipsis-horizontal" color="#d1d5db" size={20} />
            </View>

            <Image source={{ uri: item.image }} style={styles.postImage} />

            <View style={styles.postActions}>
              <View style={styles.actionLeft}>
                <Pressable onPress={() => toggleLike(item.id)}>
                  <Ionicons name={item.isLiked ? 'heart' : 'heart-outline'} color={item.isLiked ? '#ef4444' : '#fff'} size={25} />
                </Pressable>
                <Pressable onPress={() => setActiveCommentPostId(item.id)}>
                  <Ionicons name="chatbubble-outline" color="#fff" size={24} />
                </Pressable>
                <Pressable>
                  <Ionicons name="paper-plane-outline" color="#fff" size={23} />
                </Pressable>
              </View>
              <Pressable onPress={() => toggleSave(item.id)}>
                <Ionicons name={item.isSaved ? 'bookmark' : 'bookmark-outline'} color="#fff" size={23} />
              </Pressable>
            </View>

            <View style={styles.postMeta}>
              <Text style={styles.likes}>{item.likes.toLocaleString()} likes</Text>
              <Text style={styles.caption}><Text style={styles.captionUser}>{item.user} </Text>{item.caption}</Text>
              <Pressable onPress={() => setActiveCommentPostId(item.id)}>
                <Text style={styles.commentsLink}>View all {item.comments} comments</Text>
              </Pressable>
              <Text style={styles.timeText}>{item.time}</Text>
            </View>
          </View>
        )}
      />

      <NativeCommentsModal visible={activeCommentPostId !== null} onClose={() => setActiveCommentPostId(null)} />

      <Modal transparent visible={isNotificationsOpen} animationType="slide" onRequestClose={() => setIsNotificationsOpen(false)}>
        <Pressable style={styles.sheetBackdrop} onPress={() => setIsNotificationsOpen(false)} />
        <View style={styles.sheet}>
          <View style={styles.sheetBar} />
          <Text style={styles.sheetTitle}>Notifications</Text>
          <Text style={styles.sheetHint}>You have 5 new notifications.</Text>
          <Pressable style={styles.sheetCloseBtn} onPress={() => setIsNotificationsOpen(false)}><Text style={styles.sheetCloseText}>Close</Text></Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function SearchScreen() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('For You');

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#000' }]}>
      <View style={{ paddingHorizontal: 14, paddingTop: 10, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#ffffff1a', backgroundColor: '#000' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1, position: 'relative', justifyContent: 'center' }}>
            <View style={{ position: 'absolute', left: 12, zIndex: 1 }}>
              <Ionicons name="search-outline" color="#9ca3af" size={20} />
            </View>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search..."
              placeholderTextColor="#6b7280"
              style={{ height: 46, backgroundColor: '#1A1A1A', borderRadius: 999, borderWidth: 1, borderColor: '#ffffff1f', color: '#fff', paddingLeft: 40, paddingRight: 42 }}
            />
            {query ? (
              <Pressable onPress={() => setQuery('')} style={{ position: 'absolute', right: 10, width: 24, height: 24, borderRadius: 12, backgroundColor: '#27272a', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="close" color="#d1d5db" size={14} />
              </Pressable>
            ) : null}
          </View>
          <Pressable style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="mic-outline" color="#fff" size={20} />
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingTop: 12, paddingBottom: 2 }}>
          {searchCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <Pressable
                key={category}
                onPress={() => setActiveCategory(category)}
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 8,
                  borderRadius: 999,
                  backgroundColor: active ? '#fff' : 'transparent',
                  borderWidth: active ? 0 : 1,
                  borderColor: '#27272a',
                }}
              >
                <Text style={{ color: active ? '#000' : '#9ca3af', fontSize: 14, fontWeight: '600' }}>{category}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={exploreItems}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 120, backgroundColor: '#000' }}
        columnWrapperStyle={{ gap: 2 }}
        renderItem={({ item }) => (
          <View style={{ width: '50%', aspectRatio: 3 / 4, padding: 1, position: 'relative', backgroundColor: '#111' }}>
            <Image source={{ uri: item.url }} style={{ width: '100%', height: '100%' }} />
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, backgroundColor: '#00000066' }} />
            <View style={{ position: 'absolute', left: 10, bottom: 8, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <Ionicons name={item.type === 'video' ? 'play' : 'image-outline'} color="#fff" size={14} />
              <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700' }}>{item.views}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

function ReelsScreen() {
  const [reels, setReels] = useState(reelsData);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [activeCommentReelId, setActiveCommentReelId] = useState<string | null>(null);
  const [viewportHeight, setViewportHeight] = useState(Dimensions.get('window').height);
  const reelHeight = Math.max(560, viewportHeight);

  const toggleLike = (id: string) => {
    setReels((prev) => prev.map((reel) => (reel.id === id ? { ...reel, isLiked: !reel.isLiked } : reel)));
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#000' }]} onLayout={(event) => setViewportHeight(event.nativeEvent.layout.height)}>
      <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 20, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: '700' }}>Reels</Text>
        <View style={{ width: 24, height: 24 }} />
      </View>

      <FlatList
        data={reels}
        keyExtractor={(item) => item.id}
        pagingEnabled
        decelerationRate="fast"
        snapToAlignment="start"
        snapToInterval={reelHeight}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 0 }}
        onMomentumScrollEnd={(event) => {
          const y = event.nativeEvent.contentOffset.y;
          const index = Math.round(y / reelHeight);
          if (index !== activeReelIndex) setActiveReelIndex(index);
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={{ width: '100%', height: reelHeight, backgroundColor: '#000' }}>
            <ReelVideoPlayer src={item.video} isActive={activeReelIndex === index}>
              <Image source={{ uri: item.poster }} style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0 }} resizeMode="cover" />

              <LinearGradient
                colors={['#00000066', 'transparent']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 120 }}
              />
              <LinearGradient
                colors={['transparent', '#0000008a']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 220 }}
              />

              <View style={{ position: 'absolute', right: 14, bottom: 100, alignItems: 'center', gap: 20 }}>
                <View style={{ position: 'relative' }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: '#fff', overflow: 'hidden' }}>
                    <Image source={{ uri: item.avatar }} style={{ width: '100%', height: '100%' }} />
                  </View>
                  <Pressable style={{ position: 'absolute', left: '50%', transform: [{ translateX: -10 }], bottom: -8, width: 20, height: 20, borderRadius: 10, backgroundColor: '#3b82f6', borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="add" size={12} color="#fff" />
                  </Pressable>
                </View>

                <Pressable onPress={() => toggleLike(item.id)} style={{ alignItems: 'center', gap: 4 }}>
                  <Ionicons name={item.isLiked ? 'heart' : 'heart-outline'} size={30} color={item.isLiked ? '#ef4444' : '#fff'} />
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>{item.likes}</Text>
                </Pressable>

                <Pressable onPress={() => setActiveCommentReelId(item.id)} style={{ alignItems: 'center', gap: 4 }}>
                  <Ionicons name="chatbubble-outline" size={29} color="#fff" />
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>{item.comments}</Text>
                </Pressable>

                <Pressable style={{ alignItems: 'center', gap: 4 }}>
                  <Ionicons name="arrow-redo-outline" size={29} color="#fff" />
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>{item.shares}</Text>
                </Pressable>

                <Pressable>
                  <Ionicons name="ellipsis-horizontal" size={28} color="#fff" />
                </Pressable>

                <View style={{ width: 40, height: 40, borderRadius: 8, borderWidth: 2, borderColor: '#fff', overflow: 'hidden', marginTop: 2 }}>
                  <Image source={{ uri: item.avatar }} style={{ width: '100%', height: '100%' }} />
                </View>
              </View>

              <View style={{ position: 'absolute', left: 14, right: 86, bottom: 24 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>{item.user}</Text>
                  <Pressable style={{ borderWidth: 1, borderColor: '#fff', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 3 }}>
                    <Text style={{ color: '#fff', fontSize: 11, fontWeight: '600' }}>Follow</Text>
                  </Pressable>
                </View>

                <Text style={{ color: '#fff', fontSize: 14, lineHeight: 20, marginBottom: 10 }} numberOfLines={2}>{item.description}</Text>

                <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#00000050', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 }}>
                  <Ionicons name="musical-notes-outline" size={14} color="#fff" />
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '500' }} numberOfLines={1}>{item.music}</Text>
                </View>
              </View>
            </ReelVideoPlayer>
          </View>
        )}
      />

      <NativeCommentsModal visible={activeCommentReelId !== null} onClose={() => setActiveCommentReelId(null)} />
    </SafeAreaView>
  );
}

function CreateScreen() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<CreateTabType>('Video');
  const [selectedImage, setSelectedImage] = useState('https://picsum.photos/seed/100/800/800');
  const galleryImages = useMemo(() => Array.from({ length: 24 }).map((_, i) => `https://picsum.photos/seed/${i + 100}/400/400`), []);

  const tabs: CreateTabType[] = ['Post', 'Video', 'Story', 'Live'];

  const renderTabSelector = () => (
    <View style={{ height: 48, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
      {tabs.map((tab) => {
        const active = activeTab === tab;
        return (
          <Pressable key={tab} onPress={() => setActiveTab(tab)} style={{ alignItems: 'center', paddingVertical: 4 }}>
            <Text style={{ color: active ? '#fff' : '#9ca3af', fontSize: 15, fontWeight: active ? '700' : '500' }}>{tab}</Text>
            {active ? <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#fff', marginTop: 6 }} /> : <View style={{ height: 10 }} />}
          </Pressable>
        );
      })}
    </View>
  );

  if (activeTab === 'Post') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: '#000' }]}>
        <View style={{ paddingTop: 10, paddingBottom: 10, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
            <Pressable onPress={() => navigation.goBack()} style={{ marginLeft: -4, padding: 4 }}>
              <Ionicons name="close" size={30} color="#fff" />
            </Pressable>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '600' }}>New Post</Text>
          </View>
          <Pressable>
            <Text style={{ color: '#3b82f6', fontSize: 16, fontWeight: '600' }}>Next</Text>
          </Pressable>
        </View>

        <View style={{ width: '100%', aspectRatio: 1, backgroundColor: '#111827' }}>
          <Image source={{ uri: selectedImage }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        </View>

        <View style={{ height: 48, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>Recents</Text>
            <Ionicons name="chevron-down" color="#fff" size={16} />
          </Pressable>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#1f2937', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="layers-outline" color="#fff" size={16} />
            </Pressable>
            <Pressable style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#1f2937', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="camera-outline" color="#fff" size={16} />
            </Pressable>
          </View>
        </View>

        <FlatList
          data={galleryImages}
          keyExtractor={(item) => item}
          numColumns={4}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable style={{ width: '25%', aspectRatio: 1, padding: 0.5, backgroundColor: '#000' }} onPress={() => setSelectedImage(item)}>
              <Image source={{ uri: item }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
            </Pressable>
          )}
        />

        <View style={{ borderTopWidth: 1, borderTopColor: '#ffffff1a', borderTopLeftRadius: 22, borderTopRightRadius: 22, paddingTop: 6, paddingBottom: 26, backgroundColor: '#000' }}>
          {renderTabSelector()}
        </View>
      </SafeAreaView>
    );
  }

  const toolItems = activeTab === 'Story'
    ? [
        { icon: 'text-outline', label: 'Create' },
        { icon: 'infinite-outline', label: 'Boomerang' },
        { icon: 'grid-outline', label: 'Layout' },
        { icon: 'hand-right-outline', label: 'Hands-free' },
      ]
    : [
        { icon: 'sync-outline', label: 'Flip' },
        { icon: 'flash-outline', label: 'Speed' },
        { icon: 'time-outline', label: 'Timer' },
        { icon: 'color-wand-outline', label: 'Filters' },
      ];

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#000' }]}>
      <View style={{ position: 'absolute', inset: 0 as any, borderBottomLeftRadius: 26, borderBottomRightRadius: 26, overflow: 'hidden' }}>
        <Image
          source={{
            uri: activeTab === 'Story'
              ? 'https://images.unsplash.com/photo-1611162618479-ee4d1e02548c?q=80&w=1000&auto=format&fit=crop'
              : 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1000&auto=format&fit=crop',
          }}
          style={{ width: '100%', height: '100%', opacity: 0.82 }}
          resizeMode="cover"
        />
      </View>

      <View style={{ paddingTop: 10, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Pressable onPress={() => navigation.goBack()} style={{ marginLeft: -8, padding: 8 }}>
          <Ionicons name="close" size={30} color="#fff" />
        </Pressable>
        {activeTab !== 'Live' ? (
          <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: '#ffffff1a', borderRadius: 999, backgroundColor: '#00000050', paddingHorizontal: 14, paddingVertical: 8 }}>
            <Ionicons name="musical-notes-outline" size={16} color="#fff" />
            <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>Add Sound</Text>
          </Pressable>
        ) : <View style={{ width: 98 }} />}
        <View style={{ width: 34 }} />
      </View>

      <View style={{ position: 'absolute', top: 128, right: 14, alignItems: 'center', gap: 18 }}>
        {toolItems.map((item) => (
          <View key={item.label} style={{ alignItems: 'center', gap: 4 }}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#00000040', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={item.icon as any} size={20} color="#fff" />
            </View>
            <Text style={{ color: '#fff', fontSize: 11, fontWeight: '500' }}>{item.label}</Text>
          </View>
        ))}
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#00000040', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="chevron-down" size={20} color="#fff" />
        </View>
      </View>

      <View style={{ flex: 1 }} />

      <LinearGradient
        colors={['transparent', '#000000cc', '#000']}
        style={{ paddingTop: 36, paddingBottom: 26, alignItems: 'center' }}
      >
        <View style={{ width: '100%', paddingHorizontal: 40, marginBottom: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <View style={{ width: 44, height: 44, borderRadius: 12, borderWidth: 1, borderColor: '#ffffff33', backgroundColor: '#00000066', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="image-outline" size={21} color="#fff" />
            </View>
            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '500' }}>Upload</Text>
          </View>

          <Pressable style={{ width: 84, height: 84, borderRadius: 42, borderWidth: 4, borderColor: (activeTab === 'Video' || activeTab === 'Live') ? '#ff3b30cc' : '#ffffffcc', alignItems: 'center', justifyContent: 'center', padding: 6 }}>
            <View style={{ width: '100%', height: '100%', borderRadius: 99, backgroundColor: (activeTab === 'Video' || activeTab === 'Live') ? '#ff3b30' : '#fff' }} />
          </Pressable>

          <View style={{ alignItems: 'center', gap: 6 }}>
            <View style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: '#ffffff33', backgroundColor: '#00000066', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="sparkles-outline" size={20} color="#fff" />
            </View>
            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '500' }}>Effects</Text>
          </View>
        </View>

        {renderTabSelector()}
      </LinearGradient>
    </SafeAreaView>
  );
}

function ReelVideoPlayer({ src, isActive, children }: { src: string; isActive: boolean; children?: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (isActive) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [isActive]);

  return (
    <Pressable style={{ flex: 1 }} onPress={() => setIsPlaying((prev) => !prev)}>
      <Video
        source={{ uri: src }}
        style={{ width: '100%', height: '100%' }}
        resizeMode={ResizeMode.COVER}
        shouldPlay={isActive && isPlaying}
        isLooping
        isMuted={false}
      />

      {!isPlaying ? (
        <View style={{ position: 'absolute', inset: 0 as any, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#00000066', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="play" color="#fff" size={28} style={{ marginLeft: 2 }} />
          </View>
        </View>
      ) : null}

      {children}
    </Pressable>
  );
}

function NativeCommentsModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [comments, setComments] = useState(initialNativeComments);
  const [newComment, setNewComment] = useState('');

  const toggleLike = (commentId: number) => {
    setComments((prev) => prev.map((comment) => (
      comment.id === commentId
        ? { ...comment, isLiked: !comment.isLiked, likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1 }
        : comment
    )));
  };

  const handlePost = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      user: 'alex_chen',
      userImage: 'https://i.pravatar.cc/150?img=12',
      text: newComment,
      time: 'Just now',
      likes: 0,
      isLiked: false,
    };

    setComments((prev) => [comment, ...prev]);
    setNewComment('');
  };

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: '#00000099' }} onPress={onClose} />

      <View style={{ height: '70%', backgroundColor: '#1A1A1A', borderTopLeftRadius: 18, borderTopRightRadius: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1f2937' }}>
          <View style={{ width: 24 }} />
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>Comments</Text>
          <Pressable onPress={onClose} style={{ padding: 2 }}>
            <Ionicons name="close" size={24} color="#fff" />
          </Pressable>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 20 }} showsVerticalScrollIndicator={false}>
          {comments.map((comment) => (
            <View key={comment.id} style={{ flexDirection: 'row', gap: 10 }}>
              <Image source={{ uri: comment.userImage }} style={{ width: 36, height: 36, borderRadius: 18 }} />

              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <View style={{ flex: 1, paddingRight: 4 }}>
                    <Text style={{ color: '#fff', fontSize: 13 }}>
                      <Text style={{ fontWeight: '700' }}>{comment.user} </Text>
                      <Text style={{ color: '#e5e7eb' }}>{comment.text}</Text>
                    </Text>
                  </View>

                  <Pressable onPress={() => toggleLike(comment.id)} style={{ marginTop: 2 }}>
                    <Ionicons name={comment.isLiked ? 'heart' : 'heart-outline'} size={14} color={comment.isLiked ? '#ef4444' : '#9ca3af'} />
                  </Pressable>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 6 }}>
                  <Text style={{ color: '#6b7280', fontSize: 12, fontWeight: '600' }}>{comment.time}</Text>
                  {comment.likes > 0 ? <Text style={{ color: '#6b7280', fontSize: 12, fontWeight: '600' }}>{comment.likes}</Text> : null}
                  <Pressable><Text style={{ color: '#9ca3af', fontSize: 12, fontWeight: '600' }}>Reply</Text></Pressable>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={{ borderTopWidth: 1, borderTopColor: '#1f2937', backgroundColor: '#1A1A1A', paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=12' }} style={{ width: 36, height: 36, borderRadius: 18 }} />
            <View style={{ flex: 1, position: 'relative' }}>
              <TextInput
                value={newComment}
                onChangeText={setNewComment}
                placeholder="Add a comment..."
                placeholderTextColor="#9ca3af"
                style={{ height: 42, borderRadius: 999, backgroundColor: '#2A2A2A', color: '#fff', fontSize: 14, paddingLeft: 14, paddingRight: 56 }}
                onSubmitEditing={handlePost}
              />
              {newComment.trim() ? (
                <Pressable onPress={handlePost} style={{ position: 'absolute', right: 12, top: 0, bottom: 0, justifyContent: 'center' }}>
                  <Text style={{ color: '#3b82f6', fontSize: 14, fontWeight: '700' }}>Post</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function ChatsScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#121212' }]}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <View style={{ flex: 1, height: 44, backgroundColor: '#2A2A2A', borderRadius: 16, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="search-outline" color="#9ca3af" size={20} />
          <Text style={{ color: '#9ca3af', fontSize: 14 }}>Search chats and messages</Text>
        </View>
        <Pressable style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: '#2A2A2A', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="create-outline" color="#d1d5db" size={20} />
        </Pressable>
      </View>

      <FlatList
        data={chatsData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate('ChatDetail', { id: item.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 12 }}>
            <View style={{ position: 'relative' }}>
              <Image source={{ uri: item.avatar }} style={{ width: 56, height: 56, borderRadius: 28, borderWidth: 1, borderColor: '#1f2937' }} />
              {item.online ? <View style={{ position: 'absolute', right: 0, bottom: 0, width: 16, height: 16, borderRadius: 8, backgroundColor: '#22c55e', borderWidth: 2, borderColor: '#121212' }} /> : null}
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
                <Text style={{ color: '#fff', fontSize: 17, fontWeight: '600', paddingRight: 8 }} numberOfLines={1}>{item.name}</Text>
                <Text style={{ color: '#9ca3af', fontSize: 12 }}>{item.time}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#9ca3af', fontSize: 15, flex: 1, paddingRight: 12 }} numberOfLines={1}>{item.message}</Text>
                {item.unread ? (
                  <View style={{ minWidth: 24, height: 24, borderRadius: 12, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 }}>
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{item.unread}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

function ChatDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const chatId = route.params?.id ?? '1';
  const chat = chatsData.find((c) => c.id === chatId) ?? chatsData[0];
  const [message, setMessage] = useState('');
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#000' }]}>
      <View style={{ paddingHorizontal: 14, paddingTop: 8, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#ffffff1a', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable onPress={() => navigation.goBack()} style={{ padding: 6, marginLeft: -6 }}>
          <Ionicons name="chevron-back" color="#fff" size={30} />
        </Pressable>

        <View style={{ flex: 1, marginLeft: 8, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ position: 'relative' }}>
            <Image source={{ uri: chat.avatar }} style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#ffffff1a' }} />
            {chat.online ? (
              <View style={{ position: 'absolute', right: 0, bottom: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: '#22c55e', borderWidth: 2, borderColor: '#000' }} />
            ) : null}
          </View>
          <View style={{ flexDirection: 'column' }}>
            <Text style={{ color: '#9ca3af', fontSize: 11, fontWeight: '500' }}>@alex_chen</Text>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700', lineHeight: 20 }}>{chat.name}</Text>
            <Text style={{ color: '#22c55e', fontSize: 11, fontWeight: '500' }}>Online</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
          <Pressable onPress={() => navigation.navigate('VideoCall', { id: chat.id })} style={{ padding: 8 }}>
            <Ionicons name="videocam-outline" color="#fff" size={24} />
          </Pressable>
          <Pressable style={{ padding: 8, marginRight: -6 }}>
            <Ionicons name="ellipsis-horizontal" color="#fff" size={22} />
          </Pressable>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 14, paddingTop: 14, paddingBottom: 18, gap: 18 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
          <View style={{ backgroundColor: '#262626', borderRadius: 18, borderTopLeftRadius: 6, paddingHorizontal: 14, paddingVertical: 12 }}>
            <Text style={{ color: '#fff', fontSize: 16, lineHeight: 22 }}>Hey! Did you see that new video? It's hilarious!</Text>
          </View>
          <Text style={{ color: '#6b7280', fontSize: 11, marginTop: 4, marginLeft: 4 }}>10:05 AM</Text>
        </View>

        <View style={{ alignSelf: 'flex-end', maxWidth: '85%' }}>
          <View style={{ backgroundColor: '#2563eb', borderRadius: 18, borderTopRightRadius: 6, paddingHorizontal: 14, paddingVertical: 12 }}>
            <Text style={{ color: '#fff', fontSize: 16, lineHeight: 22 }}>Yeah, I saw it! Totally reminds me of that TikTok trend.</Text>
          </View>
          <View style={{ marginTop: 4, marginRight: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
            <Text style={{ color: '#6b7280', fontSize: 11 }}>10:06 AM</Text>
            <Ionicons name="checkmark-done" color="#2563eb" size={14} />
          </View>
        </View>

        <View style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
          <View style={{ backgroundColor: '#262626', borderRadius: 18, borderTopLeftRadius: 6, padding: 8 }}>
            <View style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', marginBottom: 8, borderWidth: 1, borderColor: '#ffffff12' }}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1000&auto=format&fit=crop' }} style={{ width: 240, height: 160 }} resizeMode="cover" />
              <View style={{ position: 'absolute', top: 8, left: 8, width: 24, height: 24, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#000' }}>
                <Image source={{ uri: chat.avatar }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 6, paddingBottom: 2 }}>
              <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#ef444433', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="heart" color="#ef4444" size={10} />
              </View>
              <Text style={{ color: '#d1d5db', fontSize: 13, fontWeight: '500' }}>Liked by 45 people</Text>
            </View>
          </View>
          <Text style={{ color: '#6b7280', fontSize: 11, marginTop: 4, marginLeft: 4 }}>10:07 AM</Text>
        </View>

        <View style={{ alignSelf: 'flex-end', maxWidth: '85%' }}>
          <View style={{ backgroundColor: '#2563eb', borderRadius: 18, borderTopRightRadius: 6, paddingHorizontal: 14, paddingVertical: 12 }}>
            <Text style={{ color: '#fff', fontSize: 16, lineHeight: 22 }}>That's awesome! We should go there sometime. 😂</Text>
          </View>
          <View style={{ marginTop: 4, marginRight: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
            <Text style={{ color: '#6b7280', fontSize: 11 }}>10:08 AM</Text>
            <Ionicons name="checkmark-done" color="#2563eb" size={14} />
          </View>
        </View>

        <View style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
          <View style={{ width: 260, backgroundColor: '#262626', borderRadius: 18, borderTopLeftRadius: 6, padding: 8 }}>
            <View style={{ height: 140, borderRadius: 12, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center', marginBottom: 8, overflow: 'hidden' }}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#ffffff33', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="play" color="#fff" size={18} style={{ marginLeft: 2 }} />
              </View>
              <View style={{ position: 'absolute', left: 12, right: 12, bottom: 12, height: 4, borderRadius: 2, backgroundColor: '#ffffff4d' }}>
                <View style={{ width: '33%', height: 4, borderRadius: 2, backgroundColor: '#fff' }}>
                  <View style={{ position: 'absolute', right: -3, top: -3.5, width: 11, height: 11, borderRadius: 6, backgroundColor: '#fff' }} />
                </View>
              </View>
            </View>
            <Text style={{ color: '#fff', fontSize: 15, fontWeight: '700', paddingHorizontal: 6, paddingBottom: 2 }}>New TikTok Share</Text>
          </View>
          <Text style={{ color: '#6b7280', fontSize: 11, marginTop: 4, marginLeft: 4 }}>10:09 AM</Text>
        </View>
      </ScrollView>

      <View style={{ borderTopWidth: 1, borderTopColor: '#ffffff1a', paddingHorizontal: 10, paddingTop: 10, paddingBottom: 20, backgroundColor: '#000', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Pressable style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#262626', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="happy-outline" color="#fff" size={20} />
        </Pressable>

        <View style={{ flex: 1, minHeight: 40, borderRadius: 22, backgroundColor: '#262626', paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center' }}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Message..."
            placeholderTextColor="#9ca3af"
            style={{ flex: 1, color: '#fff', fontSize: 15, paddingVertical: 0 }}
          />
          <View style={{ marginLeft: 6, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            {message.trim().length > 0 ? (
              <Pressable>
                <Ionicons name="send" color="#3b82f6" size={20} />
              </Pressable>
            ) : (
              <>
                <Ionicons name="camera-outline" color="#fff" size={20} />
                <Ionicons name="image-outline" color="#fff" size={20} />
              </>
            )}
          </View>
        </View>

        {message.trim().length === 0 ? (
          <Pressable style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#262626', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="mic-outline" color="#fff" size={20} />
          </Pressable>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

function VideoCallScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={[styles.screen, { justifyContent: 'center', alignItems: 'center' }]}>
      <Ionicons name="videocam" color="#fff" size={54} />
      <Text style={{ color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 14 }}>Video Call</Text>
      <Pressable onPress={() => navigation.goBack()} style={{ marginTop: 24, backgroundColor: '#ef4444', borderRadius: 999, paddingHorizontal: 20, paddingVertical: 10 }}><Text style={{ color: '#fff', fontWeight: '700' }}>End Call</Text></Pressable>
    </SafeAreaView>
  );
}

function EditProfileScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#121212' }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingTop: 8, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#ffffff1a' }}>
        <Pressable onPress={() => navigation.goBack()} style={{ width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="chevron-back" color="#fff" size={24} />
        </Pressable>
        <Text style={{ color: '#fff', fontSize: 17, fontWeight: '600' }}>Edit profile</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ color: '#ec4899', fontSize: 15, fontWeight: '600' }}>Save</Text>
        </Pressable>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center', marginTop: 26, marginBottom: 28 }}>
          <Pressable style={{ width: 96, height: 96, borderRadius: 48, overflow: 'hidden', borderWidth: 2, borderColor: '#2A2A2A', backgroundColor: '#1f2937' }}>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=11' }} style={{ width: '100%', height: '100%', opacity: 0.6 }} />
            <View style={{ position: 'absolute', inset: 0 as any, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="camera-outline" color="#fff" size={30} />
            </View>
          </Pressable>
          <Pressable style={{ marginTop: 14 }}>
            <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>Change photo</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <View style={{ borderBottomWidth: 1, borderBottomColor: '#ffffff1a', paddingBottom: 10, marginBottom: 18 }}>
            <Text style={{ color: '#9ca3af', fontSize: 13, fontWeight: '500', marginBottom: 6 }}>Name</Text>
            <TextInput defaultValue="Alex Chen" placeholderTextColor="#4b5563" style={{ color: '#fff', fontSize: 16, paddingVertical: 0 }} />
          </View>

          <View style={{ borderBottomWidth: 1, borderBottomColor: '#ffffff1a', paddingBottom: 10, marginBottom: 18 }}>
            <Text style={{ color: '#9ca3af', fontSize: 13, fontWeight: '500', marginBottom: 6 }}>Username</Text>
            <TextInput defaultValue="alexchen" placeholderTextColor="#4b5563" style={{ color: '#fff', fontSize: 16, paddingVertical: 0 }} />
            <Text style={{ color: '#6b7280', fontSize: 12, marginTop: 8 }}>tiktok.com/@alexchen</Text>
          </View>

          <View style={{ borderBottomWidth: 1, borderBottomColor: '#ffffff1a', paddingBottom: 10, marginBottom: 26 }}>
            <Text style={{ color: '#9ca3af', fontSize: 13, fontWeight: '500', marginBottom: 6 }}>Bio</Text>
            <TextInput
              defaultValue="Digital Creator | Sharing life's moments | Seattle 📍"
              placeholderTextColor="#4b5563"
              multiline
              maxLength={80}
              textAlignVertical="top"
              style={{ color: '#fff', fontSize: 16, minHeight: 64, paddingVertical: 0 }}
            />
          </View>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <Text style={{ color: '#9ca3af', fontSize: 13, fontWeight: '700', letterSpacing: 0.8, marginBottom: 12 }}>SOCIAL</Text>

          <View style={{ borderBottomWidth: 1, borderBottomColor: '#ffffff1a', paddingBottom: 10, marginBottom: 18 }}>
            <Text style={{ color: '#9ca3af', fontSize: 13, fontWeight: '500', marginBottom: 6 }}>Instagram</Text>
            <TextInput placeholder="Add Instagram to your profile" placeholderTextColor="#4b5563" style={{ color: '#fff', fontSize: 16, paddingVertical: 0 }} />
          </View>

          <View style={{ borderBottomWidth: 1, borderBottomColor: '#ffffff1a', paddingBottom: 10 }}>
            <Text style={{ color: '#9ca3af', fontSize: 13, fontWeight: '500', marginBottom: 6 }}>YouTube</Text>
            <TextInput placeholder="Add YouTube to your profile" placeholderTextColor="#4b5563" style={{ color: '#fff', fontSize: 16, paddingVertical: 0 }} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ConnectionsScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={styles.screen}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1f1f1f' }}>
        <Pressable onPress={() => navigation.goBack()}><Ionicons name="chevron-back" color="#fff" size={26} /></Pressable>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>Connections</Text>
      </View>
      <View style={{ padding: 14 }}>
        <Text style={{ color: '#fff', marginBottom: 8 }}>Followers: 1,14k</Text>
        <Text style={{ color: '#fff' }}>Following: 63</Text>
      </View>
    </SafeAreaView>
  );
}

function ActivityHistoryScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={styles.screen}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1f1f1f' }}>
        <Pressable onPress={() => navigation.goBack()}><Ionicons name="chevron-back" color="#fff" size={26} /></Pressable>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>Activity History</Text>
      </View>
      <View style={{ padding: 14, gap: 10 }}>
        <Text style={{ color: '#d1d5db' }}>sarah.j liked your post</Text>
        <Text style={{ color: '#d1d5db' }}>mike.travels followed you</Text>
      </View>
    </SafeAreaView>
  );
}

function SettingsScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={styles.screen}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1f1f1f' }}>
        <Pressable onPress={() => navigation.goBack()}><Ionicons name="chevron-back" color="#fff" size={26} /></Pressable>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>Settings</Text>
      </View>
      <View style={{ padding: 14, gap: 10 }}>
        <View style={{ backgroundColor: '#1f1f1f', borderRadius: 10, padding: 12 }}><Text style={{ color: '#fff' }}>Privacy</Text></View>
        <View style={{ backgroundColor: '#1f1f1f', borderRadius: 10, padding: 12 }}><Text style={{ color: '#fff' }}>Notifications</Text></View>
        <View style={{ backgroundColor: '#1f1f1f', borderRadius: 10, padding: 12 }}><Text style={{ color: '#fff' }}>Security</Text></View>
      </View>
    </SafeAreaView>
  );
}

function StoryViewerScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const initialIndex = storyViewerData.findIndex((s) => s.id === String(route.params?.id));
  const [currentIndex, setCurrentIndex] = useState(initialIndex >= 0 ? initialIndex : 0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const currentStory = storyViewerData[currentIndex];

  useEffect(() => {
    if (isPaused || !currentStory) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < storyViewerData.length - 1) {
            setCurrentIndex((prevIndex) => prevIndex + 1);
            setIsLiked(false);
            return 0;
          }

          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate('Main');
          }
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [currentIndex, currentStory, isPaused, navigation]);

  const handleNext = () => {
    if (currentIndex < storyViewerData.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setProgress(0);
      setIsLiked(false);
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Main');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setProgress(0);
      setIsLiked(false);
      return;
    }
    setProgress(0);
  };

  if (!currentStory) return null;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#000' }]}>
      <Image source={{ uri: currentStory.image }} style={{ width: '100%', height: '100%', position: 'absolute' }} resizeMode="cover" />
      <LinearGradient colors={['#00000099', 'transparent', '#000000cc']} style={{ position: 'absolute', inset: 0 as any }} />

      <View style={{ flex: 1 }}>
        <View style={{ paddingTop: 10, paddingHorizontal: 12, gap: 10 }}>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {storyViewerData.map((story, idx) => {
              const width = idx === currentIndex ? `${progress}%` : idx < currentIndex ? '100%' : '0%';
              return (
                <View key={story.id} style={{ flex: 1, height: 2, borderRadius: 8, backgroundColor: '#ffffff4d', overflow: 'hidden' }}>
                  <View style={{ height: 2, width: width as any, borderRadius: 8, backgroundColor: '#fff' }} />
                </View>
              );
            })}
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Image source={{ uri: currentStory.avatar }} style={{ width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#ffffff33' }} />
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>{currentStory.user}</Text>
              <Text style={{ color: '#ffffff99', fontSize: 14 }}>{currentStory.time}</Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Pressable><Ionicons name="ellipsis-horizontal" color="#fff" size={23} /></Pressable>
              <Pressable onPress={() => navigation.goBack()}><Ionicons name="close" color="#fff" size={30} /></Pressable>
            </View>
          </View>
        </View>

        <View style={{ flex: 1, flexDirection: 'row' }}>
          <Pressable
            style={{ width: '33%', height: '100%' }}
            onPress={handlePrev}
            onPressIn={() => setIsPaused(true)}
            onPressOut={() => setIsPaused(false)}
          />
          <Pressable
            style={{ width: '67%', height: '100%' }}
            onPress={handleNext}
            onPressIn={() => setIsPaused(true)}
            onPressOut={() => setIsPaused(false)}
          />
        </View>

        <View style={{ paddingHorizontal: 12, paddingTop: 8, paddingBottom: 20, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, borderWidth: 1, borderColor: '#ffffff66', borderRadius: 999, paddingHorizontal: 16, height: 46, justifyContent: 'center' }}>
            <TextInput
              placeholder={`Gửi tin nhắn cho ${currentStory.user}`}
              placeholderTextColor="#ffffffcc"
              style={{ color: '#fff', fontSize: 14, paddingVertical: 0 }}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            />
          </View>

          <Pressable onPress={() => setIsLiked((prev) => !prev)} style={{ padding: 4 }}>
            <Ionicons name={isLiked ? 'heart' : 'heart-outline'} color={isLiked ? '#ef4444' : '#fff'} size={28} />
          </Pressable>

          <Pressable style={{ padding: 4 }}>
            <Ionicons name="paper-plane-outline" color="#fff" size={27} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

function ProfileScreen() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<TabType>('posts');
  const [showMenu, setShowMenu] = useState(false);
  const data = activeTab === 'posts' ? profilePostsData : activeTab === 'reels' ? profileReelsData : profileTaggedData;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: '#121212' }]}>
      <View style={styles.profileTop}><Text style={styles.profileName}>Alex Chen</Text><Pressable onPress={() => setShowMenu(true)} style={styles.iconBtn}><Ionicons name="menu" color="#fff" size={28} /></Pressable></View>
      <View style={styles.profileHeader}><View style={{ position: 'relative' }}><LinearGradient colors={['#fb923c', '#ec4899', '#9333ea']} style={styles.profileRing}><Image source={{ uri: 'https://i.pravatar.cc/150?img=11' }} style={styles.profileAvatar} /></LinearGradient><Pressable style={styles.profilePlus}><Ionicons name="add" color="#fff" size={16} /></Pressable></View><View style={styles.statsWrap}><View style={styles.stat}><Text style={styles.statNum}>49</Text><Text style={styles.statLabel}>Posts</Text></View><Pressable style={styles.stat} onPress={() => navigation.navigate('Connections')}><Text style={styles.statNum}>1,14k</Text><Text style={styles.statLabel}>Followers</Text></Pressable><Pressable style={styles.stat} onPress={() => navigation.navigate('Connections')}><Text style={styles.statNum}>63</Text><Text style={styles.statLabel}>Following</Text></Pressable></View></View>
      <View style={styles.bioWrap}><Text style={styles.bioName}>Alex Chen</Text><Text style={styles.bioText}>Digital Creator | Sharing life's moments | Seattle</Text><View style={styles.profileBtns}><Pressable style={styles.grayBtn} onPress={() => navigation.navigate('EditProfile')}><Text style={styles.grayBtnText}>Edit Profile</Text></Pressable><Pressable style={styles.grayBtn} onPress={() => navigation.navigate('Create')}><Text style={styles.grayBtnText}>Create Content</Text></Pressable></View></View>
      <View style={styles.tabsRow}><Pressable style={[styles.tabBtn, activeTab === 'posts' && styles.tabBtnActive]} onPress={() => setActiveTab('posts')}><Ionicons name="grid-outline" size={23} color={activeTab === 'posts' ? '#fff' : '#808080'} /></Pressable><Pressable style={[styles.tabBtn, activeTab === 'reels' && styles.tabBtnActive]} onPress={() => setActiveTab('reels')}><Ionicons name="videocam-outline" size={23} color={activeTab === 'reels' ? '#fff' : '#808080'} /></Pressable><Pressable style={[styles.tabBtn, activeTab === 'tagged' && styles.tabBtnActive]} onPress={() => setActiveTab('tagged')}><Ionicons name="person-add-outline" size={23} color={activeTab === 'tagged' ? '#fff' : '#808080'} /></Pressable></View>
      <FlatList data={data} keyExtractor={(item: any) => item.id} numColumns={3} contentContainerStyle={{ paddingBottom: 120 }} renderItem={({ item }: any) => (<View style={activeTab === 'reels' ? styles.gridReelCell : styles.gridCell}><Image source={{ uri: item.image }} style={styles.gridImage} />{(activeTab !== 'reels' && item.isCarousel) ? <Ionicons name="layers" size={15} color="#fff" style={styles.overlayIcon} /> : null}{activeTab === 'reels' ? <View style={styles.reelViews}><Ionicons name="play" size={11} color="#fff" /><Text style={styles.reelViewsText}>{item.views}</Text></View> : null}</View>)} />
      <Modal transparent visible={showMenu} animationType="slide" onRequestClose={() => setShowMenu(false)}><Pressable style={styles.sheetBackdrop} onPress={() => setShowMenu(false)} /><View style={styles.sheet}><View style={styles.sheetBar} /><Pressable style={styles.sheetItem} onPress={() => { setShowMenu(false); navigation.navigate('ActivityHistory'); }}><Ionicons name="time-outline" color="#fff" size={22} /><Text style={styles.sheetText}>Lịch sử hoạt động</Text></Pressable><Pressable style={styles.sheetItem} onPress={() => { setShowMenu(false); navigation.navigate('Settings'); }}><Ionicons name="settings-outline" color="#fff" size={22} /><Text style={styles.sheetText}>Cài đặt và quyền riêng tư</Text></Pressable><View style={styles.sheetDivider} /><Pressable style={styles.sheetItem} onPress={() => { setShowMenu(false); navigation.reset({ index: 0, routes: [{ name: 'Login' }] }); }}><Ionicons name="log-out-outline" color="#ef4444" size={22} /><Text style={[styles.sheetText, { color: '#ef4444' }]}>Đăng xuất</Text></Pressable></View></Modal>
    </SafeAreaView>
  );
}

function PlaceholderScreen({ title }: { title: string }) {
  return <SafeAreaView style={styles.screenCenter}><Text style={styles.placeholder}>{title}</Text></SafeAreaView>;
}

function MainTabs() {
  const tabIcon = useMemo(() => ({ Feed: 'home', Search: 'search-outline', Reels: 'film-outline', Chats: 'chatbubble-outline', Profile: 'person-outline' }), []);
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#6f7a91',
        tabBarStyle: {
          backgroundColor: '#0a0a0a',
          borderTopColor: '#191919',
          borderTopWidth: 1,
          height: 92,
          paddingTop: 10,
          paddingBottom: 26,
        },
        tabBarItemStyle: {
          paddingVertical: 0,
          marginHorizontal: 2,
        },
        tabBarIcon: ({ color }) => (
          <Ionicons
            name={tabIcon[route.name as keyof typeof tabIcon] as any}
            color={color}
            size={25}
          />
        ),
      })}
    >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Reels" component={ReelsScreen} />
      <Tab.Screen name="Chats" component={ChatsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNative() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Create" component={CreateScreen} />
        <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />
        <Stack.Screen name="VideoCall" component={VideoCallScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="Connections" component={ConnectionsScreen} />
        <Stack.Screen name="ActivityHistory" component={ActivityHistoryScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="StoryViewer" component={StoryViewerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  screenCenter: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  placeholder: { color: '#fff', fontSize: 22, fontWeight: '700' },
  loginRoot: { flex: 1 },
  loginSafeArea: { flex: 1 },
  loginInner: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  logoWrap: { alignItems: 'center', marginBottom: 20 },
  logoOuter: { width: 98, height: 98, borderRadius: 49, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginBottom: 12, position: 'relative' },
  logoInnerRing: { width: 82, height: 82, borderRadius: 41, backgroundColor: '#a855f7', alignItems: 'center', justifyContent: 'center' },
  logoCenter: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  logoDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#7e22ce' },
  logoTail: { position: 'absolute', right: -7, top: 14, width: 12, height: 12, backgroundColor: '#fff', transform: [{ rotate: '45deg' }] },
  logoCapsule: { position: 'absolute', right: -17, top: 43, width: 56, height: 26, borderRadius: 999, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  logoCapsuleInner: { width: 38, height: 10, borderRadius: 999, backgroundColor: '#ec4899' },
  brand: { color: '#fff', fontSize: 36, fontWeight: '800', textAlign: 'center' },
  welcomeWrap: { marginBottom: 20 },
  welcome: { color: '#fff', fontSize: 28, fontWeight: '700', textAlign: 'center' },
  sub: { color: '#ffffffcc', fontSize: 17, textAlign: 'center', marginTop: 4 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: '#ffffff66', borderRadius: 999, paddingHorizontal: 16, paddingVertical: 13, backgroundColor: '#ffffff2e' },
  inputWrapGap: { marginTop: 10 },
  input: { flex: 1, color: '#fff', fontSize: 16 },
  linkMini: { color: '#fff', fontWeight: '700' },
  loginBtn: { marginTop: 10, borderRadius: 999, backgroundColor: '#fff', paddingVertical: 15, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  loginBtnText: { color: '#7e22ce', fontWeight: '800', fontSize: 17 },
  orRow: { flexDirection: 'row', alignItems: 'center', marginTop: 22, marginBottom: 16 },
  orLine: { flex: 1, height: 1, backgroundColor: '#ffffff66' },
  orText: { color: '#ffffffcc', fontSize: 13, marginHorizontal: 10 },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 18, marginBottom: 18 },
  socialBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  socialGoogle: { color: '#4285F4', fontWeight: '800', fontSize: 25 },
  signupText: { color: '#fff', textAlign: 'center', marginTop: 8, fontWeight: '600' },
  forgotSafeArea: { flex: 1 },
  forgotTopNav: { paddingHorizontal: 12, paddingTop: 6 },
  forgotBackBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  forgotContent: { flex: 1, justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 80 },
  forgotLockWrap: { alignItems: 'center', marginBottom: 24 },
  forgotLockCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#ffffff33', borderWidth: 1, borderColor: '#ffffff55', alignItems: 'center', justifyContent: 'center' },
  forgotTextWrap: { alignItems: 'center', marginBottom: 24 },
  forgotTitle: { color: '#fff', fontSize: 32, fontWeight: '800', textAlign: 'center', marginBottom: 10 },
  forgotDesc: { color: '#ffffffcc', fontSize: 15, lineHeight: 22, textAlign: 'center' },
  forgotInputWrap: { borderWidth: 1, borderColor: '#ffffff66', borderRadius: 999, backgroundColor: '#ffffff2e', paddingHorizontal: 18, paddingVertical: 13 },
  forgotInput: { color: '#fff', fontSize: 16 },
  forgotOrRow: { flexDirection: 'row', alignItems: 'center', marginTop: 24, marginBottom: 18 },
  forgotOrText: { color: '#ffffffd9', fontSize: 13, fontWeight: '700', marginHorizontal: 10 },
  forgotCreateText: { color: '#fff', textAlign: 'center', fontSize: 15, fontWeight: '700' },
  forgotBottomBar: { borderTopWidth: 1, borderTopColor: '#ffffff40', paddingTop: 14, paddingBottom: 24, alignItems: 'center', backgroundColor: '#ffffff12' },
  forgotBackToLogin: { color: '#fff', fontSize: 15, fontWeight: '700' },
  signupContent: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  signupTitle: { color: '#fff', fontSize: 32, fontWeight: '800', textAlign: 'center', marginBottom: 8 },
  signupSubtitle: { color: '#ffffffcc', fontSize: 15, textAlign: 'center' },
  socialRowTight: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 18 },
  socialBtnSmall: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  socialGoogleSmall: { color: '#4285F4', fontWeight: '800', fontSize: 22 },
  signupAlreadyText: { color: '#ffffffe6', textAlign: 'center', fontSize: 15 },
  signupAlreadyBold: { color: '#fff', fontWeight: '700' },
  feedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1f2937', backgroundColor: '#000' },
  feedTitle: { color: '#fff', fontSize: 28, fontStyle: 'italic', fontWeight: '700' },
  headerRight: { flexDirection: 'row', gap: 18, alignItems: 'center' },
  iconWrap: { position: 'relative' },
  iconBadge: { position: 'absolute', right: -6, top: -4, width: 16, height: 16, borderRadius: 8, backgroundColor: '#ef4444', alignItems: 'center', justifyContent: 'center' },
  iconBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  storiesRow: { borderBottomColor: '#1f2937', borderBottomWidth: 1, maxHeight: 118 },
  storiesContent: { paddingHorizontal: 12, paddingVertical: 10 },
  story: { width: 80, alignItems: 'center', marginHorizontal: 4 },
  storyRing: { borderRadius: 999, padding: 2 },
  storyRingActive: { backgroundColor: '#ef4444' },
  storyInner: { backgroundColor: '#000', padding: 2, borderRadius: 999, position: 'relative' },
  storyImg: { width: 68, height: 68, borderRadius: 34 },
  storyAdd: { position: 'absolute', right: -1, bottom: -1, width: 18, height: 18, borderRadius: 9, backgroundColor: '#3b82f6', borderWidth: 2, borderColor: '#000', alignItems: 'center', justifyContent: 'center' },
  storyText: { color: '#d1d5db', fontSize: 11, marginTop: 5 },
  postCard: { borderBottomWidth: 1, borderBottomColor: '#1f2937', paddingBottom: 14 },
  postHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  postUserWrap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 34, height: 34, borderRadius: 20 },
  user: { color: '#fff', fontWeight: '700', fontSize: 13 },
  location: { color: '#8e8e8e', fontSize: 11 },
  postImage: { width: '100%', height: 370, backgroundColor: '#111' },
  postActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 11 },
  actionLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  postMeta: { paddingHorizontal: 12 },
  likes: { color: '#fff', fontWeight: '700', fontSize: 13, marginBottom: 4 },
  caption: { color: '#fff', fontSize: 13, lineHeight: 18 },
  captionUser: { fontWeight: '700' },
  commentsLink: { color: '#9ca3af', fontSize: 13, marginTop: 6 },
  timeText: { color: '#6b7280', fontSize: 10, marginTop: 6 },
  sheetTitle: { color: '#fff', fontSize: 20, fontWeight: '700', paddingHorizontal: 12, marginBottom: 8 },
  sheetHint: { color: '#d1d5db', fontSize: 14, paddingHorizontal: 12, marginBottom: 14 },
  sheetCloseBtn: { alignSelf: 'flex-end', backgroundColor: '#27272a', borderRadius: 10, paddingVertical: 8, paddingHorizontal: 14, marginRight: 12, marginBottom: 6 },
  sheetCloseText: { color: '#fff', fontWeight: '700' },
  profileTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 10 },
  profileName: { color: '#fff', fontSize: 24, fontWeight: '700' },
  iconBtn: { padding: 4 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 18 },
  profileRing: { width: 96, height: 96, borderRadius: 48, padding: 3, alignItems: 'center', justifyContent: 'center' },
  profileAvatar: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: '#121212' },
  profilePlus: { position: 'absolute', right: -2, bottom: -2, width: 24, height: 24, borderRadius: 12, backgroundColor: '#3b82f6', borderWidth: 2, borderColor: '#121212', alignItems: 'center', justifyContent: 'center' },
  statsWrap: { flexDirection: 'row', flex: 1, justifyContent: 'space-around', marginLeft: 16 },
  stat: { alignItems: 'center' },
  statNum: { color: '#fff', fontSize: 22, fontWeight: '700' },
  statLabel: { color: '#9ca3af', fontSize: 13, marginTop: 2 },
  bioWrap: { paddingHorizontal: 16, paddingBottom: 16 },
  bioName: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 4 },
  bioText: { color: '#d1d5db', fontSize: 14, lineHeight: 19, marginBottom: 12 },
  profileBtns: { flexDirection: 'row', gap: 8 },
  grayBtn: { flex: 1, backgroundColor: '#2a2a2a', borderWidth: 1, borderColor: '#3f3f46', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  grayBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  tabsRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#27272a' },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 11, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabBtnActive: { borderBottomColor: '#fff' },
  gridCell: { width: '33.3333%', aspectRatio: 1, position: 'relative', backgroundColor: '#111' },
  gridReelCell: { width: '33.3333%', aspectRatio: 9 / 16, position: 'relative', backgroundColor: '#111' },
  gridImage: { width: '100%', height: '100%' },
  overlayIcon: { position: 'absolute', right: 6, top: 6 },
  reelViews: { position: 'absolute', left: 6, bottom: 6, flexDirection: 'row', alignItems: 'center', gap: 3 },
  reelViewsText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  sheetBackdrop: { flex: 1, backgroundColor: '#00000080' },
  sheet: { backgroundColor: '#121212', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 26 },
  sheetBar: { alignSelf: 'center', width: 44, height: 5, borderRadius: 999, backgroundColor: '#52525b', marginBottom: 10 },
  sheetItem: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 12, paddingVertical: 13, borderRadius: 12 },
  sheetText: { color: '#fff', fontSize: 18, fontWeight: '500' },
  sheetDivider: { height: 1, backgroundColor: '#27272a', marginVertical: 8 },
});
