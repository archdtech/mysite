<?php
if(!defined('DISALLOW_FILE_EDIT')){define('DISALLOW_FILE_EDIT', true);}
?><?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the
 * installation. You don't have to use the web site, you can
 * copy this file to "wp-config.php" and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * MySQL settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://codex.wordpress.org/Editing_wp-config.php
 *
 * @package WordPress
 */

// ** MySQL settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define('DB_NAME', 'mirroran_yhb');

/** MySQL database username */
define('DB_USER', 'mirroran_yhb');

/** MySQL database password */
define('DB_PASSWORD', 'mafqHfifzd;<');

/** MySQL hostname */
define('DB_HOST', 'localhost');

/** Database Charset to use in creating database tables. */
define('DB_CHARSET', 'utf8');

/** The Database Collate type. Don't change this if in doubt. */
define('DB_COLLATE', '');

/**#@+
 * Authentication Unique Keys and Salts.
 *
 * Change these to different unique phrases!
 * You can generate these using the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}
 * You can change these at any point in time to invalidate all existing cookies. This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define('AUTH_KEY', 'Ql,~s)nuG<F?yb.Io >!ELPCsxx7UCO:9[yY@q:tJuaScS>2E8R-aZ2s3z#5#`n$');
define('SECURE_AUTH_KEY', 'KF +wqd0FuG|QOC5^&BtP_(GRq2[+ll52B6~O$E?4<fXkUoQ?-dS>nkp8<7GY$Rz');
define('LOGGED_IN_KEY', '6j8`BbTtPmPhA^&7.Kyek&j3[lwSKewm:XYWVN=-$Q6OOnR4~Gx+[qVk3&^HezF>');
define('NONCE_KEY', '3&HL6xU=oe@E?zgnQ^**Gw+G0vz$D)]<F3Nw+nd)m%mq!RRgx`D9,lR1NSf:A&Lq');
define('AUTH_SALT', '+;)us)PYL%/[Zpt?FPc:Z4q!*kgF@)e2(n>oT0TNgrGaSGamVYFMOiIL#6rAU |w');
define('SECURE_AUTH_SALT', '`GvDftkEzg;;WNPv4R&72~vh*g6|g,R-0RvDVvLBT2h1M#dN4]]y|Fm^L.<]s.!;');
define('LOGGED_IN_SALT', '7REXTEO>q=2VD7FiIOZlpY<YDf?+SM0p&T3&ceQ=L>B1u@Zc&JVANop$?5jL8>y$');
define('NONCE_SALT', ']SfhybL6J?$eG,fPggPZw7TO-(oM^y<mt|T0Q,6&j5p!SKQ7!Ll22<Tfal;LT6CH');

/**#@-*/

/**
 * WordPress Database Table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix  = 'm8q_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the Codex.
 *
 * @link https://codex.wordpress.org/Debugging_in_WordPress
 */
define('WP_DEBUG', false);

/* That's all, stop editing! Happy blogging. */

/** Absolute path to the WordPress directory. */
if ( !defined('ABSPATH') )
	{define('ABSPATH', dirname(__FILE__) . '/');}

/** Sets up WordPress vars and included files. */
require_once(ABSPATH . 'wp-settings.php');